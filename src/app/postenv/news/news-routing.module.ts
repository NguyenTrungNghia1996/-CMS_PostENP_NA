import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AddOrEditComponent } from './copyright-notice/add-or-edit/add-or-edit.component';
import { CopyrightNoticeComponent } from './copyright-notice/copyright-notice.component';

const routes: Routes = [
    { path: 'copyright-notice', component: CopyrightNoticeComponent },
    { path: 'copyright-notice/add-or-edit', component: AddOrEditComponent },
    { path: 'copyright-notice/add-or-edit/:id', component: AddOrEditComponent },
    { path: '', redirectTo: 'copyright-notice', pathMatch: 'full' }];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class NewsRoutingModule { }
