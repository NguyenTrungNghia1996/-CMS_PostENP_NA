import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UiModule } from 'src/app/shared/ui/ui.module';
import { RoleComponent } from './role/role.component';
import { ManagerSystemRoutingModule } from './manager-system-routing.module';
import { AccountComponent } from './account/account.component';
import { NgbDatepickerModule, NgbModule, NgbTimepickerModule } from '@ng-bootstrap/ng-bootstrap';
import { NgSelectModule } from '@ng-select/ng-select';
import { BlockUIModule } from 'ng-block-ui';
import { ToastrModule } from 'ngx-toastr';
import { Select2Module } from 'ng-select2-component';
import { NgbNavModule } from '@ng-bootstrap/ng-bootstrap';
import { AddOrEditRoleComponent } from './role/add-or-edit-role/add-or-edit-role.component';
import { PageTitleModule } from 'src/app/shared/page-title/page-title.module';
import { ProfileAccountComponent } from './profile-account/profile-account.component';
import { ChangeInfomationUserComponent } from './profile-account/change-infomation-user/change-infomation-user.component';
import { ResetPasswordComponent } from './profile-account/reset-password/reset-password.component';
import { NgxDropzoneModule } from 'ngx-dropzone';
import { EditorOfficeModule } from '../editor-office/editor-office.module';

@NgModule({
  declarations: [
    RoleComponent, AccountComponent, AddOrEditRoleComponent,
    ProfileAccountComponent, ChangeInfomationUserComponent,
    ResetPasswordComponent
  ],
  imports: [
    CommonModule,
    ManagerSystemRoutingModule,
    UiModule,
    NgbModule,
    Select2Module,
    NgbDatepickerModule,
    NgbTimepickerModule,
    NgSelectModule,
    BlockUIModule.forRoot(),
    ToastrModule.forRoot(),
    NgbNavModule,
    PageTitleModule,
    NgxDropzoneModule,
    EditorOfficeModule,
  ],
  providers: [RoleComponent, AccountComponent,
    AddOrEditRoleComponent, ProfileAccountComponent,
    ChangeInfomationUserComponent, ResetPasswordComponent],
})
export class ManagerSystemModule { }
