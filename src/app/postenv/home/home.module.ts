import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PageTitleModule } from 'src/app/shared/page-title/page-title.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { UiModule } from 'src/app/shared/ui/ui.module';
import { BlockUIModule } from 'ng-block-ui';
import { ToastrModule } from 'ngx-toastr';
import { NgxDatatableModule } from "@swimlane/ngx-datatable";
import { HomeComponent } from './home.component';
import { HomeRoutingModule } from './home-routing.module';
import { NgApexchartsModule } from 'ng-apexcharts';

@NgModule({
  declarations: [HomeComponent],
  imports: [
    CommonModule,
    PageTitleModule,
    FormsModule,
    NgbModule,
    ReactiveFormsModule,
    UiModule,
    BlockUIModule.forRoot(),
    ToastrModule.forRoot(),
    NgxDatatableModule,
    HomeRoutingModule,
    NgApexchartsModule,
  ],
})
export class HomeModule { }
