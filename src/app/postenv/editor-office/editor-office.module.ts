import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UiModule } from 'src/app/shared/ui/ui.module';
import { NgbDatepickerModule, NgbModule, NgbTimepickerModule } from '@ng-bootstrap/ng-bootstrap';
import { NgSelectModule } from '@ng-select/ng-select';
import { BlockUIModule } from 'ng-block-ui';
import { ToastrModule } from 'ngx-toastr';
import { Select2Module } from 'ng-select2-component';
import { NgbAccordionModule, NgbAlertModule, NgbDropdownModule, NgbModalModule, NgbNavModule, NgbPopoverModule, NgbProgressbarModule, NgbToastModule, NgbTooltipModule } from '@ng-bootstrap/ng-bootstrap';
import { AddOrEditEditorOfficeComponent } from './add-or-edit-editor-office/add-or-edit-editor-office.component';
import { EditorOfficeComponent } from './editor-office.component';
import { EditorOfficeRoutingModule } from './editor-office.routing';
import { QuillModule } from 'ngx-quill';
import { PageTitleModule } from 'src/app/shared/page-title/page-title.module';
import { NgxDropzoneModule } from 'ngx-dropzone';
import { UserOfOfficeComponent } from './user-of-office/user-of-office.component';


@NgModule({
  declarations: [
    EditorOfficeComponent, 
    AddOrEditEditorOfficeComponent, UserOfOfficeComponent
  ],
  imports: [
    CommonModule,
    UiModule,
    NgbModule,
    Select2Module,
    NgbDatepickerModule,
    NgbTimepickerModule,
    NgSelectModule,
    BlockUIModule.forRoot(),
    ToastrModule.forRoot(),
    NgbNavModule,
    QuillModule,
    EditorOfficeRoutingModule,
    PageTitleModule,
    NgxDropzoneModule,
  ],
  exports: [AddOrEditEditorOfficeComponent],
  providers: [AddOrEditEditorOfficeComponent],
})
export class EditorOfficeModule { }
