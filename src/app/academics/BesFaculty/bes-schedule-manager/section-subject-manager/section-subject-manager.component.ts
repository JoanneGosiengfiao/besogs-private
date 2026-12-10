import { Component, OnDestroy, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';
import { GlobalService } from '../../../../global.service';
import { BesFacultyService } from '../../bes-faculty.service';
import { BesSectionResponse } from '../../bes-faculty.interfaces';

@Component({
  selector: 'app-section-subject-manager',
  templateUrl: './section-subject-manager.component.html',
  styleUrls: ['./section-subject-manager.component.scss']
})
export class SectionSubjectManagerComponent implements OnInit, OnDestroy {
  readonly schoolYears = [
    { label: '2026-2027', value: '202627' },
    { label: '2025-2026', value: '202526' },
    { label: '2024-2025', value: '202425' }
  ];
  schoolYear = this.schoolYears[0].value;
  selectedSection: BesSectionResponse | null = null;
  sections: BesSectionResponse[] = [];
  filteredSections: BesSectionResponse[] = [];
  searchTerm = '';
  filtersOpen = false;
  readonly filterGroups = [
    { label: 'Program level', value: (s: BesSectionResponse) => s.programLevel },
    { label: 'Year/Grade', value: (s: BesSectionResponse) => s.yearOrGradeLevel },
    { label: 'Adviser', only: 'Unassigned', value: (s: BesSectionResponse) => s.adviserName || 'Unassigned' },
    { label: 'Assigned subjects', only: '0', value: (s: BesSectionResponse) => String(s.assignedSubjects) }
  ].map(group => ({ ...group, options: [] as string[], selected: new Set<string>() }));

  get hasFilters(): boolean {
    return this.filterGroups.some(group => group.selected.size > 0);
  }

  toggleFilter(selected: Set<string>, value: string, checked: boolean) {
    if (checked) {
      selected.add(value);
    } else {
      selected.delete(value);
    }
    this.filterSections(this.searchTerm);
  }

  clearFilters() {
    this.filterGroups.forEach(group => group.selected.clear());
    this.filterSections(this.searchTerm);
  }
  sectionMessage = '';
  loadingSections = false;
  sectionsFailed = false;
  private request = Subscription.EMPTY;

  constructor(private faculty: BesFacultyService, private global: GlobalService) { }

  ngOnInit() {
    this.loadSections(this.schoolYear);
  }

  filterSections(term: string) {
    this.searchTerm = term;
    const query = term.trim().toLowerCase();
    this.filteredSections = this.sections.filter(section =>
      this.filterGroups.every(group => !group.selected.size || group.selected.has(group.value(section))) &&
      (!query || section.sectionName.toLowerCase().includes(query) ||
        this.filterGroups.some(group => (group.value(section) || '').toLowerCase().includes(query)))
    );
  }

  loadSections(schoolYear: string) {
    this.request.unsubscribe();
    if (schoolYear !== this.schoolYear) {
      this.clearFilters();
    }
    this.schoolYear = schoolYear;
    this.selectedSection = null;
    this.sections = [];
    this.filteredSections = [];
    this.sectionMessage = '';
    this.loadingSections = true;
    this.sectionsFailed = false;
    this.request = this.faculty.getBesSection({ schoolYear, status: true }).subscribe({
      next: response => {
        this.loadingSections = false;
        this.sections = response.data || [];
        for (const group of this.filterGroups) {
          const values = new Set(this.sections.map(group.value)
            .filter(value => value && (!group.only || value === group.only)));
          group.options = Array.from(values).sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
          group.selected.forEach(value => {
            if (!values.has(value)) group.selected.delete(value);
          });
        }
        this.filterSections(this.searchTerm);
        this.sectionMessage = this.sections.length ? '' : 'No active sections for this school year.';
      },
      error: () => {
        this.sectionsFailed = true;
        this.loadingSections = false;
        this.sectionMessage = 'Could not load sections for this school year.';
        this.global.swalAlert('Error', this.sectionMessage, 'error');
      }
    });
  }

  ngOnDestroy() {
    this.request.unsubscribe();
  }
}
