import { HttpClient, HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { CoreModule } from './core/core.module';
import { ErrorInterceptor } from './core/helpers/error.interceptor';
import { JwtInterceptor } from './core/helpers/jwt.interceptor';
import { LayoutModule } from './layout/layout.module';
import { BlockUIModule } from 'ng-block-ui';
import { ToastrModule } from 'ngx-toastr';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { NgbDateParserFormatter } from "@ng-bootstrap/ng-bootstrap";
import { NgbDateCustomParserFormatter } from "./shared/datepicker/NgbDateCustomParserFormatter";
import { NgxCurrencyModule } from 'ngx-currency';
import { environment } from "../environments/environment";
import { AngularFireMessagingModule } from "@angular/fire/compat/messaging";
import { AngularFireModule } from "@angular/fire/compat";
import { initializeApp } from "firebase/app";
import { PagesModule } from './pages/pages.module';
import { HomeModule } from './postenv/home/home.module';
import { ManagerSystemModule } from './postenv/manager-system/manager-system.module';
import { ManagerPackageModule } from './postenv/manager-package/manager-package.module';
import { ManagerProductModule } from "./postenv/manager-product/manager-product.module";
import { ManagermentSchoolModule } from './postenv/managerment-school/managerment-school.module';

initializeApp(environment.firebase);
@NgModule({
    declarations: [
        AppComponent,
    ],
    imports: [
        BrowserModule,
        HttpClientModule,
        AppRoutingModule,
        LayoutModule,
        BrowserAnimationsModule,
        CoreModule.forRoot(),
        BlockUIModule.forRoot(),
        ToastrModule.forRoot({ timeOut: 10000 }),
        NgxCurrencyModule,
        AngularFireModule.initializeApp(environment.firebase),
        AngularFireMessagingModule,
        PagesModule,
        HomeModule,
        ManagerSystemModule,
        ManagerPackageModule,
        ManagerProductModule,
        ManagermentSchoolModule
    ],
    providers: [
        { provide: HTTP_INTERCEPTORS, useClass: JwtInterceptor, multi: true },
        { provide: HTTP_INTERCEPTORS, useClass: ErrorInterceptor, multi: true },
        { provide: NgbDateParserFormatter, useClass: NgbDateCustomParserFormatter }
    ],
    bootstrap: [AppComponent]
})


export class AppModule {
}
