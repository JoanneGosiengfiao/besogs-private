import { Component, OnInit } from '@angular/core';
import { EmployeeLookupComponent } from '../../../employee-lookup/employee-lookup.component';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { GlobalService } from '../../../../../global.service';
import { BesFacultyService } from '../../../bes-faculty.service';

@Component({
  selector: 'app-add-area-head',
  templateUrl: './add-area-head.component.html',
  styleUrls: ['./add-area-head.component.scss']
})
export class AddAreaHeadComponent implements OnInit {

  constructor(public dialog: MatDialog, private global: GlobalService,
    private bes: BesFacultyService,  private dialogRef: MatDialogRef<AddAreaHeadComponent>
  ) { }

  schoolYear
  ngOnInit() {
    var sy = this.global.syear.toString().substring(0, 6);
    this.schoolYear = sy;
    
    this.ConstAreaHead();
  }
  id
  EmpInfo
  headerShowContent: boolean = false;
  fullName
  position
  keyDownFunction(event) {
    this.id && this.id.trim();

    if (event.keyCode == 13 || event.keyCode == 9 || event == "onoutfocus") {

      this.global.swalLoading("Loading Person Information");

      if (this.id != "") {
        this.bes.getEmployee(this.id)
          .map((response) => response.json())
          .subscribe(
            (res) => {
              if (res && res.data) {
                this.EmpInfo = res.data;

                this.fullName = this.EmpInfo[0].fullname;
                this.position = this.EmpInfo[0].position;

                this.headerShowContent = true;
                this.global.swalClose();

              } else {
                this.clear1();

                this.global.swalClose();
                this.global.swalAlert(
                  "Person record not found.",
                  "",
                  "warning"
                );
              }
            },
            (Error) => {
              this.clear1();
              this.global.swalAlertError(Error);
            }
          );

      }
      if (this.id == "") {
        this.global.swalClose();
        this.global.swalAlert("Enter ID Number.", "", "warning");
      }
    }
  }

  employeelookup(): void {
    const dialogRef = this.dialog.open(EmployeeLookupComponent, {
      width: "600px",
      disableClose: true,
    });

    dialogRef.afterClosed().subscribe((result) => {
      // console.log(result);

      if (result.result != "cancel") {
        this.id = result.result;
        this.keyDownFunction("onoutfocus");
      }
    });
  }

  clear1() {
    this.fullName = "";
    this.position = "";
  }

  AreaHeadData
  ConstAreaHead() {
    this.bes.getConstBesArea()
      .map((response) => response.json())
      .subscribe(
        (res) => {
          if (res && res.data) {
            this.AreaHeadData = res.data;
          }
        },
        (error) => {
          this.global.swalAlertError(error);
        }
      );
  }

  AreaHead
  save() {
    if (this.id == "" || this.id == undefined) {
      this.global.swalAlert("Please enter ID Number.", "", "warning");
      return;
    }
    if (this.AreaHead == "" || this.AreaHead == undefined) {
      this.global.swalAlert("Please select Area Head.", "", "warning");
      return;
    }

    this.global.swalLoading("Saving Area Head");
    this.bes.postBesArea({
      schoolYear: this.schoolYear,
      areaID: this.AreaHead,
      headID: this.id
    })
      .map((response) => response.json())
      .subscribe(
        (res) => {
          this.global.swalClose();
          this.global.swalAlert("Area Head saved successfully.", "", "success");
          this.closeModal();
        },
        (Error) => {
          this.global.swalClose();
          this.global.swalAlertError(Error);
        }
      );
  }
  
  closeModal(): void {
    this.dialogRef.close();
  }


}
