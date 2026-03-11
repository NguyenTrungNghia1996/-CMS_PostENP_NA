import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AddOrEditAdvertisementComponent } from './advertisement/add-or-edit-advertisement/add-or-edit-advertisement.component';
import { AdvertisementComponent } from './advertisement/advertisement.component';
import { ConfigComponent } from './config/config.component';
import { NotificationComponent } from './notification/notification.component';
import { MonthlyRevenueComponent } from './report/monthly-revenue/monthly-revenue.component';
import { MonthlySubscriptionsComponent } from './report/monthly-subscriptions/monthly-subscriptions.component';
// import { ReportComponent } from './report/report.component';
import { SupportComponent } from './support/support.component';
import {ConfigFooterComponent} from "./config-footer/config-footer.component";

const routes: Routes = [
    { path: 'config', component: ConfigComponent },
    { path: 'config-footer', component: ConfigFooterComponent },
    { path: 'notification', component: NotificationComponent },
    { path: 'report/revenue-by-month', component: MonthlyRevenueComponent },
    { path: 'report/package-month-subscriptions', component: MonthlySubscriptionsComponent },
    { path: 'support', component: SupportComponent },
    { path: 'advertisement', component: AdvertisementComponent },
    { path: 'advertisement/add', component: AddOrEditAdvertisementComponent },
    { path: 'advertisement/update/:id', component: AddOrEditAdvertisementComponent },
    { path: '', redirectTo: 'config', pathMatch: 'full' }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class SettingRoutingModule { }
