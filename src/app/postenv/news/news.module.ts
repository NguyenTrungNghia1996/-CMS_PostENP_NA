import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NewsRoutingModule } from './news-routing.module';
import { CopyrightNoticeComponent } from './copyright-notice/copyright-notice.component';
import { BlockUIModule } from 'ng-block-ui';
import { UiModule } from 'src/app/shared/ui/ui.module';
import { PermissionRoutingModule } from '../manager-system/permission/permissing-routing.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { PageTitleModule } from 'src/app/shared/page-title/page-title.module';
import { AddOrEditComponent } from './copyright-notice/add-or-edit/add-or-edit.component';
import { NgxDropzoneModule } from 'ngx-dropzone';
import { Select2Module } from 'ng-select2-component';
import { NgSelectModule } from '@ng-select/ng-select';
import { QuillModule } from 'ngx-quill';
import { EditorsRoutingModule } from 'src/app/pages/forms/editors/editors-routing.module';
import { ToastrModule } from 'ngx-toastr';
import { NgxCurrencyModule } from 'ngx-currency';
import { ShareTranslateModule } from 'src/app/share.module';
import { NgxPhotoEditorModule } from "ngx-photo-editor";
import { LayoutModule } from "../../layout/layout.module";

@NgModule({
    declarations: [CopyrightNoticeComponent, AddOrEditComponent],
    imports: [
        NewsRoutingModule,
        CommonModule,
        PageTitleModule,
        FormsModule,
        NgbModule,
        ReactiveFormsModule,
        PermissionRoutingModule,
        UiModule,
        BlockUIModule.forRoot(),
        NgxDropzoneModule,
        Select2Module,
        NgSelectModule,
        QuillModule.forRoot(),
        EditorsRoutingModule,
        ToastrModule.forRoot(),
        NgxCurrencyModule,
        ShareTranslateModule,
        NgxPhotoEditorModule,
        LayoutModule,
    ],
    providers: []
})
export class NewsModule {
}
