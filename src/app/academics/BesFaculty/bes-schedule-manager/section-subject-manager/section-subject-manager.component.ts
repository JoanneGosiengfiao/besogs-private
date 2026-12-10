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
  sections: BesSectionResponse[] = [];
  sectionMessage = '';
  loadingSections = false;
  sectionsFailed = false;
  private request = Subscription.EMPTY;

  constructor(private faculty: BesFacultyService, private global: GlobalService) { }

  ngOnInit() {
    this.loadSections(this.schoolYear);
  }

  loadSections(schoolYear: string) {
    this.request.unsubscribe();
    this.schoolYear = schoolYear;
    this.sections = [];
    this.sectionMessage = '';
    this.loadingSections = true;
    this.sectionsFailed = false;
    this.request = this.faculty.getBesSection({ schoolYear, status: true }).subscribe({
      next: response => {
        this.loadingSections = false;
        this.sections = response.data || [];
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
