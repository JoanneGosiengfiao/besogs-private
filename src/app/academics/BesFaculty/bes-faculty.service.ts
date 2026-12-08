import { Injectable } from '@angular/core';
import { Http, Headers, RequestOptions } from '@angular/http';
import { GlobalService } from '../../global.service';

@Injectable({
  providedIn: 'root'
})
export class BesFacultyService {

  constructor(private http: Http, private global: GlobalService) { }
  
    getEmployeeEmployeeLookup(keyword) {
    return this.http.get(this.global.api + 'BESOnlineGradingSystem/Employee/EmployeeLookup/' + keyword, this.global.option)
  }
}
