import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MagazineRevenueComponent } from './magazine-revenue/magazine-revenue.component';
import { AddOrEditPackageComponent } from './manager-package/add-or-edit-package/add-or-edit-package.component';
import { ManagerPackageComponent } from './manager-package/manager-package.component';
import { ManagerRevenueComponent } from './manager-revenue/manager-revenue.component';
import { PaymentRequestComponent } from "./payment-request/payment-request.component";
import { ManagerRevenueSchoolComponent } from './manager-revenue-school/manager-revenue-school.component';
import { PackageExtendComponent } from './package-extend/package-extend.component';

const routes: Routes = [
    { path: 'list', component: ManagerPackageComponent },
    { path: 'revenue-package', component: ManagerRevenueComponent },
    { path: 'revenue-magazine', component: MagazineRevenueComponent },
    { path: 'revenue-school', component: ManagerRevenueSchoolComponent },
    { path: 'payment-request', component: PaymentRequestComponent },
    { path: 'list/add', component: AddOrEditPackageComponent },
    { path: 'list/update/:id', component: AddOrEditPackageComponent },
    { path: 'package-extend', component: PackageExtendComponent },
    { path: '', redirectTo: "list", pathMatch: 'full' },

];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class ManagerPackageRoutingModule {
}
