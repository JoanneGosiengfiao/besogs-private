import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { AfterLoginRouteModule } from './after-login-route.module';
import { MaterialModule } from './../../material.module';
import { CommonModule } from '@angular/common';
import { HomeComponent } from './../../home/home.component';
import { NgxPaginationModule } from 'ngx-pagination';
import { MatChipsModule } from '@angular/material/chips';
import { ImageCropperModule } from 'ngx-image-cropper';
import { MatBadgeModule } from '@angular/material';
import { CustomNumberPipe } from './../../pipes/custom-number.pipe';
import { PopupComponent } from '../../pop-up/popup/popup.component';
import { Sub1Component } from '../../academics/sub1/sub1.component';
import { SchedSetupComponent } from '../../academics/Besogs/sched-setup/sched-setup.component';
import { SectionMaintenanceComponent } from '../../academics/Besogs/section-maintenance/section-maintenance.component';
import { SectionDialogComponent } from '../../academics/Besogs/section-maintenance/section-dialog/section-dialog.component';
import { FacultyLoadsManagerComponent } from '../../academics/Besogs/faculty-loads-manager/faculty-loads-manager.component';
import { AssignLoadsComponent } from '../../academics/Besogs/faculty-loads-manager/assign-loads/assign-loads.component';
import { MyFacultyComponent } from '../../academics/Besogs/faculty-loads-manager/my-faculty/my-faculty.component';
import { GradingSytemComponent } from '../../academics/Besogs/grading-sytem/grading-sytem.component';
import { PlotScheduleComponent } from '../../academics/Besogs/plot-schedule/plot-schedule.component';
import { BESAreaManagerComponent } from '../../academics/BesFaculty/besarea-manager/besarea-manager.component'
import { SectionSubjectManagerComponent } from '../../academics/BesFaculty/bes-schedule-manager/section-subject-manager/section-subject-manager.component';
import { SubjectsPanelComponent } from '../../academics/BesFaculty/bes-schedule-manager/section-subject-manager/subjects-panel/subjects-panel.component';

@NgModule({
  imports: [
    CommonModule,
    AfterLoginRouteModule,
    MaterialModule,
    NgxPaginationModule,
    MatChipsModule,
    ImageCropperModule,
    MatBadgeModule
  ],
  declarations: [
    HomeComponent,
    CustomNumberPipe,
    PopupComponent,
    Sub1Component,
    SchedSetupComponent,
    SectionMaintenanceComponent,
    SectionDialogComponent,
    FacultyLoadsManagerComponent,
    AssignLoadsComponent,
    MyFacultyComponent,
    GradingSytemComponent,
    PlotScheduleComponent,
    BESAreaManagerComponent,
    SectionSubjectManagerComponent,
    SubjectsPanelComponent

  ],
  entryComponents: [
    SectionDialogComponent
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AfterLoginModule { }
