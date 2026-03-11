import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { CustomerRoutingModule } from "./customer-routing.module";
import { CustomerComponent } from "./customer.component";
import { BlockUIModule } from "ng-block-ui";
import { PageTitleModule } from "src/app/shared/page-title/page-title.module";
import { UiModule } from "src/app/shared/ui/ui.module";
import {
  NgbDatepickerModule,
  NgbModule,
  NgbNavModule,
  NgbTimepickerModule,
} from "@ng-bootstrap/ng-bootstrap";
import { ViewDetailComponent } from "./view-detail-custom/view-detail-customer.component";
import { NgxDropzoneModule } from "ngx-dropzone";
import { Select2Module } from "ng-select2-component";
import { NgSelectModule } from "@ng-select/ng-select";
import { ToastrModule } from "ngx-toastr";
import { QuillModule } from "ngx-quill";
import { ResetPassowrdCustomerComponent } from "./reset-password-customer/reset-password-customer.component";
import { Daterangepicker } from "ng2-daterangepicker";

@NgModule({
    declarations: [
        CustomerComponent,
        ViewDetailComponent,
        ResetPassowrdCustomerComponent,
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
        CustomerRoutingModule,
        PageTitleModule,
        NgxDropzoneModule,
        Daterangepicker,
    ],
    exports: [
        ViewDetailComponent
    ]
})
export class CustomerModule {}
