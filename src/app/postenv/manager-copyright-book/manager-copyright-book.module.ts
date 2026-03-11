import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PageTitleModule } from 'src/app/shared/page-title/page-title.module';
import { UiModule } from 'src/app/shared/ui/ui.module';
import { BlockUIModule } from 'ng-block-ui';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { NgSelectModule } from '@ng-select/ng-select';
import { NgxDropzoneModule } from 'ngx-dropzone';
import { NgxCurrencyModule } from 'ngx-currency';
import { LayoutModule } from "../../layout/layout.module";
import { Daterangepicker } from "ng2-daterangepicker";
import { AddOrEditBookComponent } from './manager-book/add-or-edit-book/add-or-edit-book.component';
import { ManagerBookRoutingModule } from './manager-copyright-book-routing.module';
import { ManagerBookRevenueComponent } from './manager-book-revenue/manager-book-revenue.component';
import { ManagerBookSubjectComponent } from './manager-book-subject/manager-book-subject.component';
import { ManagerBookComponent } from './manager-book/manager-book.component';
import { ManagerBookOrderComponent } from './manager-book-order/manager-book-order.component';
import { ManagerBookCommentRateComponent } from './manager-book-comment-rate/manager-book-comment-rate.component';
import { ManagerCustomerComponent } from './manager-customer/manager-customer.component';
import { NgxPhotoEditorModule } from 'ngx-photo-editor';
import { NgApexchartsModule } from 'ng-apexcharts';
import { ManagerPublisherComponent } from './manager-publisher/manager-publisher.component';
import { AddOrEditPublisherComponent } from './manager-publisher/add-or-edit-publisher/add-or-edit-publisher.component';
import { QuillModule } from 'ngx-quill';
import { ManagerBookAuthorComponent } from './manager-book-author/manager-book-author.component';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { BookAdvComponent } from './book-adv/book-adv.component';
import { NgImageSliderModule } from 'ng-image-slider';
import { ResetPasswordBookCustomerComponent } from './manager-customer/reset-password-book-customer/reset-password-book-customer.component';
import { ViewDetailBookCustomerComponent } from './manager-customer/view-detail-book-customer/view-detail-book-customer.component';
import { ManagerNewsComponent } from './manager-news/manager-news.component';
import { AddOrEditNewsComponent } from './manager-news/add-or-edit-news/add-or-edit-news.component';

@NgModule({
    declarations: [
        ManagerBookComponent,
        AddOrEditBookComponent,
        ManagerBookRevenueComponent,
        ManagerBookSubjectComponent,
        ManagerBookOrderComponent,
        ManagerBookCommentRateComponent,
        ManagerCustomerComponent,
        ManagerPublisherComponent,
        AddOrEditPublisherComponent,
        ManagerBookAuthorComponent,
        BookAdvComponent,
        ResetPasswordBookCustomerComponent,
        ViewDetailBookCustomerComponent,
        ManagerNewsComponent,
        AddOrEditNewsComponent
    ],
    imports: [
        CommonModule,
        ManagerBookRoutingModule,
        PageTitleModule,
        UiModule,
        BlockUIModule.forRoot(),
        QuillModule.forRoot(),
        FormsModule,
        NgbModule,
        ReactiveFormsModule,
        NgSelectModule,
        NgxDropzoneModule,
        NgxCurrencyModule,
        LayoutModule,
        Daterangepicker,
        NgxPhotoEditorModule,
        NgApexchartsModule,
        NgxDatatableModule,
        NgImageSliderModule,
    ]
})
export class ManagerCopyrightBookModule { }
