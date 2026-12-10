import { Component, OnInit } from '@angular/core';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { EmployeeLookupComponent } from '../../../employee-lookup/employee-lookup.component';
import { GlobalService } from '../../../../../global.service';
import { BesFacultyService } from '../../../bes-faculty.service';

@Component({
  selector: 'app-add-area-faculty',
  templateUrl: './add-area-faculty.component.html',
  styleUrls: ['./add-area-faculty.component.scss']
})
export class AddAreaFacultyComponent implements OnInit {

  constructor(public dialog: MatDialog, public dialogRef: MatDialogRef<AddAreaFacultyComponent>,
    public global: GlobalService, public bes: BesFacultyService) { }

  schoolYear
  id
  image
  fullName
  position
  headerShowContent = false;
  Area
  status = true;
  AreaData = [];

  ngOnInit() {
    this.schoolYear = this.global.syear.toString().substring(0, 6);
    this.ConstArea();
  }

  ConstArea() {
    this.bes.getConstBesArea()
      .map((response) => response.json())
      .subscribe(
        (res) => {
          if (res && res.data) {
            this.AreaData = res.data;
          }
        },
        (error) => {
          this.global.swalAlertError(error);
        }
      );
  }

  keyDownFunction(event) {
    if (event.keyCode == 13 || event.keyCode == 9 || event == "onoutfocus") {
      if (!this.id) {
        this.global.swalAlert("Enter ID Number.", "", "warning");
        return;
      }
      this.global.swalLoading("Loading Person Information");
      this.bes.getEmployee(this.id)
        .map((response) => response.json())
        .subscribe(
          (res) => {
            this.global.swalClose();
            if (res && res.data && res.data.length > 0) {
              this.fullName = res.data[0].fullname;
              this.position = res.data[0].position;
              this.headerShowContent = true;
            } else {
              this.clear1();
              this.global.swalAlert("Person record not found.", "", "warning");
            }
          },
          (Error) => {
            this.clear1();
            this.global.swalClose();
            this.global.swalAlertError(Error);
          }
        );
    }
  }

  employeelookup() {
    const ref = this.dialog.open(EmployeeLookupComponent, {
      width: "600px",
      disableClose: true
    });

    ref.afterClosed().subscribe((result) => {
      if (result && result.result != "cancel") {
        this.id = result.result;
        this.keyDownFunction("onoutfocus");
      }
    });
  }

  clear1() {
    this.fullName = "";
    this.position = "";
    this.headerShowContent = false;
  }

  save() {
    if (this.id == "" || this.id == undefined) {
      this.global.swalAlert("Please enter ID Number.", "", "warning");
      return;
    }
    if (this.Area == "" || this.Area == undefined) {
      this.global.swalAlert("Please select Area.", "", "warning");
      return;
    }

    this.global.swalLoading("Saving Area Faculty");

    this.bes.postBesAreaFaculty({
      schoolYear: this.schoolYear,
      areaID: this.Area,
      facultyID: this.id,
      status: this.status
    })
      .map((response) => response.json())
      .subscribe(
        (res) => {
          this.global.swalClose();
          this.global.swalAlert("Area Faculty saved successfully.", "", "success");
          this.closeModal();
        },
        (Error) => {
          this.global.swalClose();
          this.global.swalAlertError(Error);
        }
      );
  }

  closeModal() {
    this.dialogRef.close();
  }
}