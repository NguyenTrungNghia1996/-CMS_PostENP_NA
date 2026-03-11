import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {ManagerPackageRoutingModule} from './manager-package-routing.module';
import {PageTitleModule} from 'src/app/shared/page-title/page-title.module';
import {UiModule} from 'src/app/shared/ui/ui.module';
import {BlockUIModule} from 'ng-block-ui';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {NgbModule} from '@ng-bootstrap/ng-bootstrap';
import {NgSelectModule} from '@ng-select/ng-select';
import {ManagerRevenueComponent} from './manager-revenue/manager-revenue.component';
import {ManagerPackageComponent} from './manager-package/manager-package.component';
import {NgxDropzoneModule} from 'ngx-dropzone';
import {NgxCurrencyModule} from 'ngx-currency';
import {AddOrEditPackageComponent} from './manager-package/add-or-edit-package/add-or-edit-package.component';
import {Daterangepicker} from "ng2-daterangepicker";
import {NgxPhotoEditorModule} from "ngx-photo-editor";
import {MagazineRevenueComponent} from './magazine-revenue/magazine-revenue.component';
import {LayoutModule} from "../../layout/layout.module";
import {PaymentRequestComponent} from "./payment-request/payment-request.component";
import {CustomerModule} from "../customer/customer.module";
import { ManagerRevenueSchoolComponent } from './manager-revenue-school/manager-revenue-school.component';
import { PackageExtendComponent } from './package-extend/package-extend.component';
import { map } from 'rxjs/operators';

@NgModule({
    declarations: [
        ManagerPackageComponent,
        ManagerRevenueComponent,
        AddOrEditPackageComponent,
        MagazineRevenueComponent, 
        PaymentRequestComponent, 
        ManagerRevenueComponent, 
        ManagerRevenueComponent, 
        ManagerRevenueSchoolComponent, 
        PackageExtendComponent
    ],
    imports: [
        CommonModule,
        ManagerPackageRoutingModule,
        NgbModule,
        UiModule,
        ReactiveFormsModule,
        FormsModule,
        NgxDropzoneModule,
        NgxCurrencyModule,
        Daterangepicker,
        PageTitleModule,
        BlockUIModule.forRoot(),
        NgxPhotoEditorModule,
        LayoutModule,
        CustomerModule,
        NgSelectModule,
    ],
    providers: [ManagerPackageComponent],
})
export class ManagerPackageModule {
}
