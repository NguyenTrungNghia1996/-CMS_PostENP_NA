import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { CoreModule } from 'src/app/core/core.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { UiModule } from 'src/app/shared/ui/ui.module';
import { BlockUIModule } from 'ng-block-ui';
import { SettingRoutingModule } from './setting-routing.module';
import { ConfigComponent } from './config/config.component';
import { NotificationComponent } from './notification/notification.component';
import { ReportComponent } from './report/report.component';
import { SupportComponent } from './support/support.component';
import { NgSelectModule } from "@ng-select/ng-select";
import { MonthlyRevenueComponent } from './report/monthly-revenue/monthly-revenue.component';
import { PageTitleModule } from 'src/app/shared/page-title/page-title.module';
import { Daterangepicker } from 'ng2-daterangepicker';
import { NgApexchartsModule } from 'ng-apexcharts';
import { MonthlySubscriptionsComponent } from './report/monthly-subscriptions/monthly-subscriptions.component';
import { LayoutModule } from "../../layout/layout.module";
import { NgxDropzoneModule } from "ngx-dropzone";
import { QuillModule } from "ngx-quill";
import { AdvertisementComponent } from './advertisement/advertisement.component';
import { AddOrEditAdvertisementComponent } from './advertisement/add-or-edit-advertisement/add-or-edit-advertisement.component';
import { ConfigFooterComponent } from './config-footer/config-footer.component';

@NgModule({
  declarations: [
    ConfigComponent,
    NotificationComponent,
    ReportComponent,
    SupportComponent,
    MonthlyRevenueComponent,
    MonthlySubscriptionsComponent,
    AdvertisementComponent,
    AddOrEditAdvertisementComponent,
    ConfigFooterComponent
  ],
    imports: [
        CommonModule,
        SettingRoutingModule,
        NgbModule,
        CoreModule.forRoot(),
        FormsModule,
        ReactiveFormsModule,
        UiModule,
        BlockUIModule.forRoot(),
        NgSelectModule,
        PageTitleModule,
        Daterangepicker,
        NgApexchartsModule,
        NgxDropzoneModule,
        QuillModule,
        LayoutModule,
    ],
  providers: []
})
export class SettingModule { }
