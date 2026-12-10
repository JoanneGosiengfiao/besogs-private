import { Injectable } from '@angular/core';
import { Http } from '@angular/http';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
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

  constructor(private httpClient: HttpClient, private http: Http, private global: GlobalService) { }

  private get headers(): HttpHeaders {
    return new HttpHeaders({ Authorization: 'Bearer ' + this.global.token });
  }

  getEmployeeLookup(keyword) {
    return this.http.get(this.global.api + 'BESOnlineGradingSystem/Employee/Lookup/' + keyword, this.global.option)
  }

  getEmployee(id) {
    return this.http.get(this.global.api + 'BESOnlineGradingSystem/Employee/info/' + id, this.global.option)
  }

  getConstBesArea() {
    return this.http.get(this.global.api + 'BESOnlineGradingSystem/Lookup/CONST_BES_Area', this.global.option)
  }

  // Area Head
  getBesArea(schoolYear) {
    return this.http.get(this.global.api + 'BESOnlineGradingSystem/BES_Area_Head?schoolYear=' + schoolYear, this.global.option)
  }

  postBesArea(data) {
    return this.http.post(this.global.api + 'BESOnlineGradingSystem/BES_Area_Head', data, this.global.option)
  }

  putBesArea(id, data) {
    return this.http.put(this.global.api + 'BESOnlineGradingSystem/BES_Area_Head/' + id, data, this.global.option)
  }

  deleteBesArea(id) {
    return this.http.delete(this.global.api + 'BESOnlineGradingSystem/BES_Area_Head/' + id, this.global.option)
  }

  // Area Faculty
  getBesAreaFaculty(schoolYear) {
    return this.http.get(this.global.api + 'BESOnlineGradingSystem/BES_Area_Faculty?schoolYear=' + schoolYear, this.global.option)
  }

  postBesAreaFaculty(data) {
    return this.http.post(this.global.api + 'BESOnlineGradingSystem/BES_Area_Faculty', data, this.global.option)
  }

  putBesAreaFaculty(id, data) {
    return this.http.put(this.global.api + 'BESOnlineGradingSystem/BES_Area_Faculty/' + id, data, this.global.option)
  }

  deleteBesAreaFaculty(id) {
    return this.http.delete(this.global.api + 'BESOnlineGradingSystem/BES_Area_Faculty/' + id, this.global.option)
  }

  getBesSection(params: BesSectionParams): Observable<APIResponse<BesSectionResponse>> {
    const queryParams: string[] = [];
    if (params.schoolYear != null) queryParams.push('SchoolYear=' + encodeURIComponent(String(params.schoolYear)));
    if (params.sectionID != null) queryParams.push('SectionID=' + encodeURIComponent(String(params.sectionID)));
    if (params.programLevel != null) queryParams.push('ProgramLevel=' + encodeURIComponent(String(params.programLevel)));
    if (params.yearOrGradeLevel != null) queryParams.push('YearOrGradeLevel=' + encodeURIComponent(String(params.yearOrGradeLevel)));
    if (params.status != null) queryParams.push('Status=' + encodeURIComponent(String(params.status)));
    const query = queryParams.length ? '?' + queryParams.join('&') : '';

    return this.httpClient.get<APIResponse<BesSectionResponse>>(
      `${this.global.api}BESOnlineGradingSystem/BES_Section${query}`,
      { headers: this.headers }
    );
  }

  getBesCurriculum(params: BesCurriculumParams = {}): Observable<APIResponse<BesCurriculumResponse>> {
    const queryParams: string[] = [];
    if (params.programID != null) queryParams.push('ProgramID=' + encodeURIComponent(String(params.programID)));
    if (params.programLevel != null) queryParams.push('ProgramLevel=' + encodeURIComponent(String(params.programLevel)));
    const query = queryParams.length ? '?' + queryParams.join('&') : '';

    return this.httpClient.get<APIResponse<BesCurriculumResponse>>(
      `${this.global.api}BESOnlineGradingSystem/BES_Curriculum${query}`,
      { headers: this.headers }
    );
  }

  getBesCurriculumSubject(params: BesCurriculumSubjectParams = {}): Observable<APIResponse<BesCurriculumSubjectResponse>> {
    const queryParams: string[] = [];
    if (params.programID != null) queryParams.push('ProgramID=' + encodeURIComponent(String(params.programID)));
    if (params.yearLevel != null) queryParams.push('YearLevel=' + encodeURIComponent(String(params.yearLevel)));
    // if (params.sectionID != null) queryParams.push('SectionID=' + encodeURIComponent(String(params.sectionID)));
    // if (params.schoolYear != null) queryParams.push('SchoolYear=' + encodeURIComponent(String(params.schoolYear)));
    const query = queryParams.length ? '?' + queryParams.join('&') : '';

    return this.httpClient.get<APIResponse<BesCurriculumSubjectResponse>>(
      `${this.global.api}BESOnlineGradingSystem/BES_CurriculumSubject${query}`,
      { headers: this.headers }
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

    return this.httpClient.get<APIResponse<BesSectionSubjectResponse>>(
      `${this.global.api}BESOnlineGradingSystem/BES_Section_Subject${query}`,
      { headers: this.headers }
    );
  }
}
