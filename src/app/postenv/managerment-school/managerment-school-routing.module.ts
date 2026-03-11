import { NgModule } from '@angular/core';
import { RouterModule, Routes } from "@angular/router";
import { ManagermentSchoolComponent } from './managerment-school.component';

const routes: Routes = [
    { path: '', component: ManagermentSchoolComponent },
];

@NgModule({
    declarations: [],
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class ManagermentSchoolRoutingModule {
}
