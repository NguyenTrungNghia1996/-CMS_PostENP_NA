import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CategoryTypeComponent } from './category-type/category-type.component';
import { ManagerAuthorComponent } from './manager-author/manager-author.component';
import { ManagerEventsComponent } from './manager-events/manager-events.component';
import { TimePackageComponent } from './time-package/time-package.component';

const routes: Routes = [
  { path: 'type', component: CategoryTypeComponent },
  { path: 'time', component: TimePackageComponent },
  { path: 'author', component: ManagerAuthorComponent },
  { path: 'event', component: ManagerEventsComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CategoryRoutingModule { }
