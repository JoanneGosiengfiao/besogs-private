import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { HomeComponent } from './../../home/home.component';
import { Sub1Component } from '../../academics/sub1/sub1.component';
import { SchedSetupComponent } from '../../academics/Besogs/sched-setup/sched-setup.component';
import { SectionMaintenanceComponent } from '../../academics/Besogs/section-maintenance/section-maintenance.component';
import { FacultyLoadsManagerComponent } from '../../academics/Besogs/faculty-loads-manager/faculty-loads-manager.component';
import { GradingSytemComponent } from '../../academics/Besogs/grading-sytem/grading-sytem.component';
import { PlotScheduleComponent } from '../../academics/Besogs/plot-schedule/plot-schedule.component';
import { BESAreaHeadManagerComponent } from '../../academics/BesFaculty/besarea-manager/AreaHeadManager/besareahead-manager.component'
import { EmployeeLookupComponent } from '../../academics/BesFaculty/employee-lookup/employee-lookup.component'
import { AddAreaHeadComponent } from '../../academics/BesFaculty/besarea-manager/AreaHeadManager/add-area-head/add-area-head.component'
import { AreaFacultyManagerComponent } from '../../academics/BesFaculty/besarea-manager/AreaFacultyManager/area-faculty-manager.component'
import { AddAreaFacultyComponent } from '../../academics/BesFaculty/besarea-manager/AreaFacultyManager/add-area-faculty/add-area-faculty.component'
import { SectionSubjectManagerComponent } from '../../academics/BesFaculty/bes-schedule-manager/section-subject-manager/section-subject-manager.component';

const routes: Routes = [
  { path: 'home', component: HomeComponent, outlet: 'div' },
  { path: 'app-sub1', component: Sub1Component, outlet: 'div' },
  { path: 'sched-setup', component: SchedSetupComponent, outlet: 'div' },
  { path: 'section-maintenance', component: SectionMaintenanceComponent, outlet: 'div' },
  { path: 'faculty-loads-manager', component: FacultyLoadsManagerComponent, outlet: 'div' },
  { path: 'grading-system', component: GradingSytemComponent, outlet: 'div' },
  { path: 'plot-class-schedule', component: PlotScheduleComponent, outlet: 'div' },
  { path: 'bes-area-head-manager', component: BESAreaHeadManagerComponent, outlet: 'div' },
  { path: 'section-subject-manager', component: SectionSubjectManagerComponent, outlet: 'div' },
  { path: 'employee-lookup', component: EmployeeLookupComponent, outlet: 'div' },
  { path: 'add-area-head', component: AddAreaHeadComponent, outlet: 'div' },
  { path: 'bes-area-faculty-manager', component: AreaFacultyManagerComponent, outlet: 'div' },
  { path: 'add-area-faculty', component: AddAreaFacultyComponent, outlet: 'div' },

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AfterLoginRouteModule { }
