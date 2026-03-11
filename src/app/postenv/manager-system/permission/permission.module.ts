import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PermissionComponent } from './permission.component';
import { PageTitleModule } from 'src/app/shared/page-title/page-title.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { PermissionRoutingModule } from './permissing-routing.module';
import { UiModule } from 'src/app/shared/ui/ui.module';
import { BlockUIModule } from 'ng-block-ui';
import { ToastrModule } from 'ngx-toastr';
import { NgxDatatableModule } from "@swimlane/ngx-datatable";

@NgModule({
  declarations: [PermissionComponent],
  imports: [
    CommonModule,
    PageTitleModule,
    FormsModule,
    NgbModule,
    ReactiveFormsModule,
    PermissionRoutingModule,
    UiModule,
    BlockUIModule.forRoot(),
    ToastrModule.forRoot(),
    NgxDatatableModule,
  ],
  exports: [
  ]
})
export class PermissionModule { }
