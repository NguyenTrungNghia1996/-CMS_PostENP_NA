import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AccountComponent } from './account/account.component';
import { ProfileAccountComponent } from './profile-account/profile-account.component';
import { AddOrEditRoleComponent } from './role/add-or-edit-role/add-or-edit-role.component';
import { RoleComponent } from './role/role.component';

const routes: Routes = [
  { path: 'role', component: RoleComponent },
  { path: 'role/add', component: AddOrEditRoleComponent },
  { path: 'role/update/:id', component: AddOrEditRoleComponent },
  { path: 'profile', component: ProfileAccountComponent },
  { path: 'permission', loadChildren: () => import('./permission/permission.module').then(m => m.PermissionModule) },
  { path: 'users', component: AccountComponent },
  { path: '', redirectTo: 'users', pathMatch: 'full' },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ManagerSystemRoutingModule { }
