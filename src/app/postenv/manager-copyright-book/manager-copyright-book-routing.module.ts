import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ManagerBookCommentRateComponent } from './manager-book-comment-rate/manager-book-comment-rate.component';
import { ManagerBookOrderComponent } from './manager-book-order/manager-book-order.component';
import { ManagerBookRevenueComponent } from './manager-book-revenue/manager-book-revenue.component';
import { ManagerBookSubjectComponent } from './manager-book-subject/manager-book-subject.component';
import { AddOrEditBookComponent } from './manager-book/add-or-edit-book/add-or-edit-book.component';
import { ManagerBookComponent } from './manager-book/manager-book.component';
import { ManagerCustomerComponent } from './manager-customer/manager-customer.component';
import { ManagerPublisherComponent } from './manager-publisher/manager-publisher.component';
import { AddOrEditPublisherComponent } from './manager-publisher/add-or-edit-publisher/add-or-edit-publisher.component';
import { ManagerBookAuthorComponent } from './manager-book-author/manager-book-author.component';
import { BookAdvComponent } from './book-adv/book-adv.component';
import { ViewDetailBookCustomerComponent } from './manager-customer/view-detail-book-customer/view-detail-book-customer.component';
import { ManagerNewsComponent } from './manager-news/manager-news.component';

const routes: Routes = [
    { path: 'manager-book', component: ManagerBookComponent },
    { path: 'manager-book/add', component: AddOrEditBookComponent },
    { path: 'manager-book/update/:id', component: AddOrEditBookComponent },
    { path: 'revenue-book', component: ManagerBookRevenueComponent },
    { path: 'subject-book', component: ManagerBookSubjectComponent },
    { path: 'comment-rate', component: ManagerBookCommentRateComponent },
    { path: 'manager-customer', component: ManagerCustomerComponent },
    { path: 'manager-customer/view-detail/:id', component: ViewDetailBookCustomerComponent },
    { path: 'publisher', component: ManagerPublisherComponent },
    { path: 'publisher/add', component: AddOrEditPublisherComponent },
    { path: 'publisher/update/:id', component: AddOrEditPublisherComponent },
    { path: 'order-book', component: ManagerBookOrderComponent },
    { path: 'author', component: ManagerBookAuthorComponent },
    { path: 'book-adv', component: BookAdvComponent },
    { path: 'book-news', component: ManagerNewsComponent },
    { path: '', redirectTo: "copyright-book", pathMatch: 'full' },
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class ManagerBookRoutingModule { }
