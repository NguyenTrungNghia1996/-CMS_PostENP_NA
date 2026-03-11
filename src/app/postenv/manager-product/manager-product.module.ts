import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductComponent } from './product/product.component';
import { ManagerProductRoutingModule } from "./manager-product-routing.module";
import { ProductCategoryComponent } from './product-category/product-category.component';
import { PageTitleModule } from "../../shared/page-title/page-title.module";
import { BlockUIModule } from "ng-block-ui";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { NgxDropzoneModule } from "ngx-dropzone";
import { LayoutModule } from "../../layout/layout.module";
import { AddOrEditProductComponent } from './product/add-or-edit-product/add-or-edit-product.component';
import { NgxPhotoEditorModule } from "ngx-photo-editor";
import { NgxCurrencyModule } from "ngx-currency";
import { NgSelectModule } from "@ng-select/ng-select";
import { ProductOrderComponent } from './product-order/product-order.component';
import { Daterangepicker } from "ng2-daterangepicker";


@NgModule({
    declarations: [ProductComponent, ProductCategoryComponent, AddOrEditProductComponent, ProductOrderComponent,
    ],
    imports: [
        CommonModule,
        ManagerProductRoutingModule,
        PageTitleModule,
        BlockUIModule,
        NgbModule,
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
export class ManagerProductModule {
}
