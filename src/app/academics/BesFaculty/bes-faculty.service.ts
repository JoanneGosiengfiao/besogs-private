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

  constructor(private http: Http, private global: GlobalService) { }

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
}
