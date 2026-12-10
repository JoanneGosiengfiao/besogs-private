import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { HomeComponent } from './../../home/home.component';
import { Sub1Component } from '../../academics/sub1/sub1.component';
import { SchedSetupComponent } from '../../academics/Besogs/sched-setup/sched-setup.component';
import { SectionMaintenanceComponent } from '../../academics/Besogs/section-maintenance/section-maintenance.component';
import { FacultyLoadsManagerComponent } from '../../academics/Besogs/faculty-loads-manager/faculty-loads-manager.component';
import { GradingSytemComponent } from '../../academics/Besogs/grading-sytem/grading-sytem.component';
import { PlotScheduleComponent } from '../../academics/Besogs/plot-schedule/plot-schedule.component';
import { BESAreaManagerComponent } from '../../academics/BesFaculty/besarea-manager/besarea-manager.component'
import { SectionSubjectManagerComponent } from '../../academics/BesFaculty/bes-schedule-manager/section-subject-manager/section-subject-manager.component';

const routes: Routes = [
  { path: 'home', component: HomeComponent, outlet: 'div' },
  { path: 'app-sub1', component: Sub1Component, outlet: 'div' },
  { path: 'sched-setup', component: SchedSetupComponent, outlet: 'div' },
  { path: 'section-maintenance', component: SectionMaintenanceComponent, outlet: 'div' },
  { path: 'faculty-loads-manager', component: FacultyLoadsManagerComponent, outlet: 'div' },
  { path: 'grading-system', component: GradingSytemComponent, outlet: 'div' },
  { path: 'plot-class-schedule', component: PlotScheduleComponent, outlet: 'div' },
  { path: 'bes-area-manager', component: BESAreaManagerComponent, outlet: 'div' },
  { path: 'section-subject-manager', component: SectionSubjectManagerComponent, outlet: 'div' }

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AfterLoginRouteModule { }
