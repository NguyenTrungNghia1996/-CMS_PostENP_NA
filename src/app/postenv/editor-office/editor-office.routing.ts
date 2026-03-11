import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AddOrEditEditorOfficeComponent } from './add-or-edit-editor-office/add-or-edit-editor-office.component';
import { EditorOfficeComponent } from './editor-office.component';
import { UserOfOfficeComponent } from './user-of-office/user-of-office.component';

const routes: Routes = [
  { path: '', component: EditorOfficeComponent },
  { path: 'add', component: AddOrEditEditorOfficeComponent },
  { path: 'update/:id', component: AddOrEditEditorOfficeComponent },
  { path: 'user-of-office', component: UserOfOfficeComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})

export class EditorOfficeRoutingModule { }
