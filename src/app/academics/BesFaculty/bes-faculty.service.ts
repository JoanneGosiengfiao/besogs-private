import { Injectable } from '@angular/core';
import { Http } from '@angular/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { GlobalService } from '../../global.service';
import {
  APIResponse,
  BesSectionParams,
  BesSectionResponse,
  BesCurriculumParams,
  BesCurriculumResponse,
  BesCurriculumSubjectParams,
  BesCurriculumSubjectResponse,
  BesSectionSubjectParams,
  BesSectionSubjectResponse
} from './bes-faculty.interfaces';

@Injectable({
  providedIn: 'root'
})
export class BesFacultyService {

  constructor(private http: Http, private global: GlobalService) { }

  getEmployeeEmployeeLookup(keyword) {
    return this.http.get(this.global.api + 'BESOnlineGradingSystem/Employee/EmployeeLookup/' + keyword, this.global.option)
  }

  getBesSection(params: BesSectionParams): Observable<APIResponse<BesSectionResponse>> {
    const queryParams: string[] = [];
    if (params.schoolYear != null) queryParams.push('SchoolYear=' + encodeURIComponent(String(params.schoolYear)));
    if (params.sectionID != null) queryParams.push('SectionID=' + encodeURIComponent(String(params.sectionID)));
    if (params.programLevel != null) queryParams.push('ProgramLevel=' + encodeURIComponent(String(params.programLevel)));
    if (params.yearOrGradeLevel != null) queryParams.push('YearOrGradeLevel=' + encodeURIComponent(String(params.yearOrGradeLevel)));
    if (params.status != null) queryParams.push('Status=' + encodeURIComponent(String(params.status)));
    const query = queryParams.length ? '?' + queryParams.join('&') : '';

    return this.http.get(this.global.api + 'BESOnlineGradingSystem/BES_Section' + query, this.global.option).pipe(
      map(response => response.json() as APIResponse<BesSectionResponse>)
    );
  }

  getBesCurriculum(params: BesCurriculumParams = {}): Observable<APIResponse<BesCurriculumResponse>> {
    const queryParams: string[] = [];
    if (params.programID != null) queryParams.push('ProgramID=' + encodeURIComponent(String(params.programID)));
    if (params.programLevel != null) queryParams.push('ProgramLevel=' + encodeURIComponent(String(params.programLevel)));
    const query = queryParams.length ? '?' + queryParams.join('&') : '';

    return this.http.get(this.global.api + 'BESOnlineGradingSystem/BES_Curriculum' + query, this.global.option).pipe(
      map(response => response.json() as APIResponse<BesCurriculumResponse>)
    );
  }

  getBesCurriculumSubject(params: BesCurriculumSubjectParams = {}): Observable<APIResponse<BesCurriculumSubjectResponse>> {
    const queryParams: string[] = [];
    if (params.programID != null) queryParams.push('ProgramID=' + encodeURIComponent(String(params.programID)));
    if (params.yearLevel != null) queryParams.push('YearLevel=' + encodeURIComponent(String(params.yearLevel)));
    if (params.sectionID != null) queryParams.push('SectionID=' + encodeURIComponent(String(params.sectionID)));
    if (params.schoolYear != null) queryParams.push('SchoolYear=' + encodeURIComponent(String(params.schoolYear)));
    const query = queryParams.length ? '?' + queryParams.join('&') : '';

    return this.http.get(this.global.api + 'BESOnlineGradingSystem/BES_CurriculumSubject' + query, this.global.option).pipe(
      map(response => response.json() as APIResponse<BesCurriculumSubjectResponse>)
    );
  }

  getBesSectionSubject(params: BesSectionSubjectParams = {}): Observable<APIResponse<BesSectionSubjectResponse>> {
    const queryParams: string[] = [];
    if (params.id != null) queryParams.push('ID=' + encodeURIComponent(String(params.id)));
    if (params.schoolYear != null) queryParams.push('SchoolYear=' + encodeURIComponent(String(params.schoolYear)));
    if (params.sectionID != null) queryParams.push('SectionID=' + encodeURIComponent(String(params.sectionID)));
    if (params.subjectRecordID != null) queryParams.push('SubjectRecordID=' + encodeURIComponent(String(params.subjectRecordID)));
    if (params.programID != null) queryParams.push('ProgramID=' + encodeURIComponent(String(params.programID)));
    const query = queryParams.length ? '?' + queryParams.join('&') : '';

    return this.http.get(this.global.api + 'BESOnlineGradingSystem/BES_Section_Subject' + query, this.global.option).pipe(
      map(response => response.json() as APIResponse<BesSectionSubjectResponse>)
    );
  }
}
