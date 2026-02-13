import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { SignupComponent } from './signup/signup.component';
import { AdminDashboardComponent } from './admin-dashboard/admin-dashboard.component';
import { CustomerDashboardComponent } from './customer-dashboard/customer-dashboard.component';

export const routes: Routes = [

  { path: '', component: LoginComponent },

  { path: 'signup', component: SignupComponent },

  { path: 'admin', component: AdminDashboardComponent },

  { path: 'customer', component: CustomerDashboardComponent },

  // fallback — VERY important
  { path: '**', redirectTo: '' }
];
