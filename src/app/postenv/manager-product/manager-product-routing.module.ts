import {NgModule} from '@angular/core';
import {RouterModule, Routes} from "@angular/router";
import {ProductComponent} from "./product/product.component";
import {ProductCategoryComponent} from "./product-category/product-category.component";
import {AddOrEditProductComponent} from "./product/add-or-edit-product/add-or-edit-product.component";
import {ProductOrderComponent} from "./product-order/product-order.component";

const routes: Routes = [
    {path: 'product', component: ProductComponent},
    {path: 'product/add', component: AddOrEditProductComponent},
    {path: 'product/update/:id', component: AddOrEditProductComponent},
    {path: 'category', component: ProductCategoryComponent},
    {path: 'order', component: ProductOrderComponent},
];

@NgModule({
    declarations: [],
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class ManagerProductRoutingModule {
}
