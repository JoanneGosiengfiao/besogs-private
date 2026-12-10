import { Component, OnInit, ViewChild, TemplateRef } from '@angular/core';
import { EmployeeLookupComponent } from '../../employee-lookup/employee-lookup.component';
import { MatDialog } from '@angular/material/dialog';
import { GlobalService } from '../../../../global.service';
import { BesFacultyService } from '../../bes-faculty.service';
import { AddAreaHeadComponent } from './add-area-head/add-area-head.component';
import Swal from "sweetalert2";

@Component({
  selector: 'app-besareahead-manager',
  templateUrl: './besareahead-manager.component.html',
  styleUrls: ['./besareahead-manager.component.scss']
})
export class BESAreaHeadManagerComponent implements OnInit {
  @ViewChild('editAreaDialog', { static: false }) editAreaDialog: TemplateRef<any>;

  constructor(public dialog: MatDialog, public global: GlobalService, public bes: BesFacultyService) { }

  schoolYear
  areaList = [];

  filterName = "";
  filterLevel = "";
  filterArea = "";
  filteredList = [];
  currentPage: number = 1; // Default page
  itemsPerPage: number = 10; // Items per page

  editDialogRef
  editId
  editHeadId
  editAreaId
  editFullName
  editPosition
  editImage
  origHeadId
  origAreaId
  AreaHeadData = [];

  ngOnInit() {
    this.schoolYear = this.global.syear.toString().substring(0, 6);
    this.loadAreaHeads();
  }

  // ---------- LIST ----------
  loadAreaHeads() {
    this.bes.getBesArea(this.schoolYear)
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

    this.filteredList = this.areaList.filter((item) =>
      (item.headName || "").toLowerCase().includes(n) &&
      (item.areaLevel || "").toLowerCase().includes(l) &&
      (item.areaName || "").toLowerCase().includes(a)
    );

    this.currentPage = 1;
  }

  clearFilter() {
    this.filterName = "";
    this.filterLevel = "";
    this.filterArea = "";
    this.applyFilter();
  }

  // ---------- ADD ----------
  openAddAreaHead() {
    const dialogRef = this.dialog.open(AddAreaHeadComponent, {
      width: "600px",
      disableClose: true,
    });

    dialogRef.afterClosed().subscribe((result) => {
      this.loadAreaHeads();
    });
  }

  // ---------- DELETE ----------
  deleteArea(item) {
    Swal.fire({
      title: "Delete this Area Head?",
      text: item.headName + " - " + item.areaName,
      type: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes",
      cancelButtonText: "No",
    }).then((result) => {
      if (result.value) {
        this.global.swalLoading("Deleting Area Head");
        this.bes.deleteBesArea(item.id)
          .map((response) => response.json())
          .subscribe(
            (res) => {
              this.global.swalClose();
              this.global.swalAlert("Area Head deleted.", "", "success");
              this.loadAreaHeads();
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
  openEditAreaHead(item) {
    this.editId = item.id;
    this.editHeadId = item.headID;
    this.editAreaId = item.areaID;
    this.editFullName = item.headName;
    this.editPosition = "";
    this.editImage = "";

    this.origHeadId = item.headID;
    this.origAreaId = item.areaID;

    this.editDialogRef = this.dialog.open(this.editAreaDialog, {
      width: "600px",
      disableClose: true
    });

    this.ConstAreaHead();
    this.editKeyDown("onoutfocus");
  }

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

  compareArea(a, b) {
    return a == b;
  }

  editKeyDown(event) {
    if (event.keyCode == 13 || event.keyCode == 9 || event == "onoutfocus") {
      if (!this.editHeadId) {
        return;
      }
      this.global.swalLoading("Loading Person Information");
      this.bes.getEmployee(this.editHeadId)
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
        this.editHeadId = result.result;
        this.editKeyDown("onoutfocus");
      }
    });
  }

  hasChanges() {
    return this.editHeadId != this.origHeadId || this.editAreaId != this.origAreaId;
  }

  updateArea() {
    if (!this.editHeadId) {
      this.global.swalAlert("Please enter ID Number.", "", "warning");
      return;
    }
    if (!this.editAreaId) {
      this.global.swalAlert("Please select Area.", "", "warning");
      return;
    }

    this.global.swalLoading("Updating Area Head");

    this.bes.putBesArea(this.editId, {
      schoolYear: this.schoolYear,
      AreaID: this.editAreaId,
      headID: this.editHeadId
    })
      .map((response) => response.json())
      .subscribe(
        (res) => {
          this.global.swalClose();
          this.global.swalAlert("Area Head updated successfully.", "", "success");
          this.editDialogRef.close();
          this.loadAreaHeads();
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