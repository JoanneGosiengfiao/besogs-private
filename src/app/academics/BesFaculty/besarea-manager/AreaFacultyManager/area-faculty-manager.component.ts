import { Component, OnInit, ViewChild, TemplateRef } from '@angular/core';
import { EmployeeLookupComponent } from '../../employee-lookup/employee-lookup.component';
import { MatDialog } from '@angular/material/dialog';
import { GlobalService } from '../../../../global.service';
import { BesFacultyService } from '../../bes-faculty.service';
import { AddAreaFacultyComponent } from './add-area-faculty/add-area-faculty.component';
import Swal from "sweetalert2";

@Component({
  selector: 'app-area-faculty-manager',
  templateUrl: './area-faculty-manager.component.html',
  styleUrls: ['./area-faculty-manager.component.scss']
})
export class AreaFacultyManagerComponent implements OnInit {
  @ViewChild('editAreaDialog', { static: false }) editAreaDialog: TemplateRef<any>;

  constructor(public dialog: MatDialog, public global: GlobalService, public bes: BesFacultyService) { }

  schoolYear
  areaList = [];

  filterName = "";
  filterLevel = "";
  filterArea = "";
    filterStatus = "all";
  filteredList = [];
  currentPage: number = 1; // Default page
  itemsPerPage: number = 10; // Items per page

  editDialogRef
  editId
  editFacultyId
  editAreaId
  editStatus
  editFullName
  editPosition
  editImage
  origFacultyId
  origAreaId
  origStatus
  AreaData = [];

  ngOnInit() {
    this.schoolYear = this.global.syear.toString().substring(0, 6);
    this.loadAreaFaculty();
  }

  // ---------- LIST ----------
  loadAreaFaculty() {
    this.bes.getBesAreaFaculty(this.schoolYear)
      .map((response) => response.json())
      .subscribe(
        (res) => {
          this.areaList = res.data || [];
          this.applyFilter();
        },
        (Error) => {
          this.global.swalAlertError(Error);
        }
      );
  }

  // ---------- FILTER ----------
  applyFilter() {
    var n = this.filterName.trim().toLowerCase();
    var l = this.filterLevel.trim().toLowerCase();
    var a = this.filterArea.trim().toLowerCase();
    var s = this.filterStatus;

    this.filteredList = this.areaList.filter((item) =>
      (item.facultyName || "").toLowerCase().includes(n) &&
      (item.areaLevel || "").toLowerCase().includes(l) &&
      (item.areaName || "").toLowerCase().includes(a) &&
      (s == "all" || (s == "active" && item.status) || (s == "inactive" && !item.status))
    );

    this.currentPage = 1;
  }

  clearFilter() {
    this.filterName = "";
    this.filterLevel = "";
    this.filterArea = "";
    this.filterStatus = "all";
    this.applyFilter();
  }

  // ---------- ADD ----------
  openAddAreaFaculty() {
    const dialogRef = this.dialog.open(AddAreaFacultyComponent, {
      width: "600px",
      disableClose: true,
    });

    dialogRef.afterClosed().subscribe((result) => {
      this.loadAreaFaculty();
    });
  }

  // ---------- DELETE ----------
  deleteArea(item) {
    Swal.fire({
      title: "Delete this Area Faculty?",
      text: item.facultyName + " - " + item.areaName,
      type: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes",
      cancelButtonText: "No",
    }).then((result) => {
      if (result.value) {
        this.global.swalLoading("Deleting Area Faculty");
        this.bes.deleteBesAreaFaculty(item.id)
          .map((response) => response.json())
          .subscribe(
            (res) => {
              this.global.swalClose();
              this.global.swalAlert("Area Faculty deleted.", "", "success");
              this.loadAreaFaculty();
            },
            (Error) => {
              this.global.swalClose();
              this.global.swalAlertError(Error);
            }
          );
      }
    });
  }

  // ---------- UPDATE ----------
  openEditAreaFaculty(item) {
    this.editId = item.id;
    this.editFacultyId = item.facultyID;
    this.editAreaId = item.areaID;
    this.editStatus = item.status;
    this.editFullName = item.facultyName;
    this.editPosition = "";
    this.editImage = "";

    this.origFacultyId = item.facultyID;
    this.origAreaId = item.areaID;
    this.origStatus = item.status;

    this.editDialogRef = this.dialog.open(this.editAreaDialog, {
      width: "600px",
      disableClose: true
    });

    this.ConstArea();
    this.editKeyDown("onoutfocus");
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

  compareArea(a, b) {
    return a == b;
  }

  editKeyDown(event) {
    if (event.keyCode == 13 || event.keyCode == 9 || event == "onoutfocus") {
      if (!this.editFacultyId) {
        return;
      }
      this.global.swalLoading("Loading Person Information");
      this.bes.getEmployee(this.editFacultyId)
        .map((response) => response.json())
        .subscribe(
          (res) => {
            this.global.swalClose();
            if (res && res.data && res.data.length > 0) {
              this.editFullName = res.data[0].fullname;
              this.editPosition = res.data[0].position;
            } else {
              this.editFullName = "";
              this.editPosition = "";
              this.global.swalAlert("Person record not found.", "", "warning");
            }
          },
          (Error) => {
            this.global.swalClose();
            this.global.swalAlertError(Error);
          }
        );
    }
  }

  editEmployeeLookup() {
    const ref = this.dialog.open(EmployeeLookupComponent, {
      width: "600px",
      disableClose: true
    });

    ref.afterClosed().subscribe((result) => {
      if (result && result.result != "cancel") {
        this.editFacultyId = result.result;
        this.editKeyDown("onoutfocus");
      }
    });
  }

  hasChanges() {
    return this.editFacultyId != this.origFacultyId ||
      this.editAreaId != this.origAreaId ||
      this.editStatus != this.origStatus;
  }

  updateArea() {
    if (!this.editFacultyId) {
      this.global.swalAlert("Please enter ID Number.", "", "warning");
      return;
    }
    if (!this.editAreaId) {
      this.global.swalAlert("Please select Area.", "", "warning");
      return;
    }

    this.global.swalLoading("Updating Area Faculty");

    this.bes.putBesAreaFaculty(this.editId, {
      schoolYear: this.schoolYear,
      areaID: this.editAreaId,
      facultyID: this.editFacultyId,
      status: this.editStatus
    })
      .map((response) => response.json())
      .subscribe(
        (res) => {
          this.global.swalClose();
          this.global.swalAlert("Area Faculty updated successfully.", "", "success");
          this.editDialogRef.close();
          this.loadAreaFaculty();
        },
        (Error) => {
          this.global.swalClose();
          this.global.swalAlertError(Error);
        }
      );
  }

  closeEditModal() {
    this.editDialogRef.close();
  }
}