import { Component, OnInit } from '@angular/core';
import { GlobalService } from './../../../global.service';
import { BesFacultyService } from '../bes-faculty.service';
import { MatDialog, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material';
import { Inject } from '@angular/core';

@Component({
  selector: 'app-employee-lookup',
  templateUrl: './employee-lookup.component.html',
  styleUrls: ['./employee-lookup.component.scss']
})
export class EmployeeLookupComponent implements OnInit {

  x = 1
  arraystud = [];
  keyword = ''
  tempkeyword = ''
  newArrayStud = []

  constructor(public dialog: MatDialog, public dialogRef: MatDialogRef<EmployeeLookupComponent>, @Inject(MAT_DIALOG_DATA) public data: any, public global: GlobalService, private bes: BesFacultyService) { }

  ngOnInit() {
  }

  select(param) {
    this.dialogRef.close({ result: param.employeeId, name: param.fullName, data: param });
  }
  
   keyDownFunction(event) {
  if (event.keyCode == 13 || event.keyCode == 9 || event == 'onoutfocus') {
    this.x = 0;

    if (this.keyword != '') {
      this.tempkeyword = this.keyword;
      this.arraystud = undefined;

      this.bes.getEmployeeEmployeeLookup(this.keyword)
        .map(response => response.json())
        .subscribe(
          res => {
            this.arraystud = res.data;
          },
          error => {
            this.global.swalAlertError(error);
          }
        );
    }
  }
}

  close(): void {
    this.dialogRef.close({ result: 'cancel' });
  }


}
