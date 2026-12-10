import { Component, Input, OnChanges, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';
import { GlobalService } from '../../../../../global.service';
import { BesSectionSubjectResponse } from '../../../bes-faculty.interfaces';
import { BesFacultyService } from '../../../bes-faculty.service';

@Component({
  selector: 'app-subjects-panel',
  templateUrl: './subjects-panel.component.html',
  styleUrls: ['./subjects-panel.component.scss']
})
export class SubjectsPanelComponent implements OnChanges, OnDestroy {
  @Input() sectionId: number | null = null;
  @Input() sectionName: string | null = null;
  state: 'idle' | 'loading' | 'error' | 'empty' | 'content' = 'idle';
  subjects: BesSectionSubjectResponse[] = [];
  filterText = '';
  filteredSubjects: BesSectionSubjectResponse[] = [];
  private request = Subscription.EMPTY;

  constructor(private faculty: BesFacultyService, private global: GlobalService) {}

  ngOnChanges() {
    this.filterText = '';
    this.loadSubjects();
  }

  filterSubjects(value: string) {
    this.filterText = value;
    const query = value.trim().toLowerCase();
    this.filteredSubjects = this.subjects.filter(subject =>
      [subject.subjectTitle, subject.subjectID].some(field => (field || '').toLowerCase().includes(query))
    );
  }

  loadSubjects() {
    this.request.unsubscribe();
    this.subjects = [];
    this.filteredSubjects = [];
    if (this.sectionId == null) {
      this.state = 'idle';
      return;
    }

    this.state = 'loading';
    this.request = this.faculty.getBesSectionSubject({ sectionID: this.sectionId }).subscribe({
      next: response => {
        this.subjects = response.data || [];
        this.filterSubjects(this.filterText);
        this.state = this.subjects.length ? 'content' : 'empty';
      },
      error: () => {
        this.state = 'error';
        this.global.swalAlert('Error', 'Could not load subjects for this section.', 'error');
      }
    });
  }

  ngOnDestroy() {
    this.request.unsubscribe();
  }
}
