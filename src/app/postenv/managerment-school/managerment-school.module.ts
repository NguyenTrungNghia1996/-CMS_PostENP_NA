import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ManagermentSchoolRoutingModule } from "./managerment-school-routing.module";
import { PageTitleModule } from "../../shared/page-title/page-title.module";
import { BlockUIModule } from "ng-block-ui";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { NgxDropzoneModule } from "ngx-dropzone";
import { LayoutModule } from "../../layout/layout.module";
import { NgxCurrencyModule } from "ngx-currency";
import { ManagermentSchoolComponent } from './managerment-school.component';
import { NgSelectModule } from "@ng-select/ng-select";
import { Daterangepicker } from "ng2-daterangepicker";
import { NgxPhotoEditorModule } from 'ngx-photo-editor';
import { AddOrEditSchoolComponent } from './add-or-edit-school/add-or-edit-school.component';
import { CoreModule } from 'src/app/core/core.module';
import { UiModule } from 'src/app/shared/ui/ui.module';


@NgModule({
    declarations: [
        ManagermentSchoolComponent, AddOrEditSchoolComponent
    ],
    imports: [
        CommonModule,
        ManagermentSchoolRoutingModule,
        CoreModule.forRoot(),
        PageTitleModule,
        BlockUIModule,
        NgbModule,
        UiModule,
        ReactiveFormsModule,
        NgxDropzoneModule,
        LayoutModule,
        FormsModule,
        NgxPhotoEditorModule,
        NgxCurrencyModule,
        NgSelectModule,
        Daterangepicker,
    ]
})
export class ManagermentSchoolModule {
}
