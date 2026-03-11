import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CategoryRoutingModule } from './category-routing.module';
import { CategoryTypeComponent } from './category-type/category-type.component';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { CoreModule } from 'src/app/core/core.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { UiModule } from 'src/app/shared/ui/ui.module';
import { BlockUIModule } from 'ng-block-ui';
import { PageTitleModule } from 'src/app/shared/page-title/page-title.module';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { TimePackageComponent } from './time-package/time-package.component';
import { ManagerAuthorComponent } from './manager-author/manager-author.component';
import { ManagerEventsComponent } from './manager-events/manager-events.component';
import { NgSelectModule } from '@ng-select/ng-select';

@NgModule({
  declarations: [
    CategoryTypeComponent,
    TimePackageComponent,
    ManagerAuthorComponent,
    ManagerEventsComponent
  ],
  imports: [
    CommonModule,
    CategoryRoutingModule,
    NgbModule,
    CoreModule.forRoot(),
    FormsModule,
    ReactiveFormsModule,
    UiModule,
    BlockUIModule.forRoot(),
    PageTitleModule,
    NgxDatatableModule,
    NgSelectModule,

  ],
  providers: [CategoryTypeComponent]
})
export class CategoryModule { }
