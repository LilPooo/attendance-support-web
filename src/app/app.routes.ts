import { Routes } from '@angular/router';
import { PageNotFoundComponent } from './features/page-not-found/page-not-found.component';
import { DashboardComponent } from './features/dashboard/pages/dashboard/dashboard.component';
import { SettingsAndProfileComponent } from './features/settings-and-profile/pages/settings/settings-and-profile.component';
import { TeachersComponent } from './features/teachers/teachers.component';
import { BillingComponent } from './features/billing/pages/billing/billing.component';
import { ExamsComponent } from './features/exams/pages/exams/exams.component';
import { StudentsComponent } from './features/students/pages/student-list-page/student-list-page.component';
import { StudentDetailPageComponent } from './features/students/pages/student-detail-page/student-detail-page.component';
import { AssignmentDetailPageComponent } from './features/dashboard/pages/assignment-detail-page/assignment-detail-page.component';
export const routes: Routes = [

    { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
    { path: 'dashboard', component: DashboardComponent },
    { path: 'teacher', component: TeachersComponent },
    { path: 'students-classes', component: StudentsComponent },
    { path: 'students/:rollNum', component: StudentDetailPageComponent },
    { path: 'assignments/:id', component: AssignmentDetailPageComponent },
    { path: 'billing', component: BillingComponent },
    { path: 'settings', component: SettingsAndProfileComponent },
    { path: 'exams', component: ExamsComponent },
    { path: '**', component: PageNotFoundComponent }
];
