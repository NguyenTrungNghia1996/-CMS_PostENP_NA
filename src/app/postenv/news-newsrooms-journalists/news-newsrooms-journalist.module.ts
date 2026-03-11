import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PageTitleModule } from 'src/app/shared/page-title/page-title.module';
import { UiModule } from 'src/app/shared/ui/ui.module';
import { BlockUIModule } from 'ng-block-ui';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { NgSelectModule } from '@ng-select/ng-select';
import { NgxDropzoneModule } from 'ngx-dropzone';
import { NgxCurrencyModule } from 'ngx-currency';
import { Daterangepicker } from "ng2-daterangepicker";
import { NgxPhotoEditorModule } from "ngx-photo-editor";
import { LayoutModule } from "../../layout/layout.module";
import { NewsManagermentRoutingModule } from './news-newsrooms-journalist-routing.module';
import { NewsManagermentComponent } from './news-managerment/news-managerment.component';
import { AddOrEditComponentNews } from './news-managerment/add-or-edit/add-or-edit.component';
import { QuillModule } from 'ngx-quill';
import { JournalistProfileComponent } from './journalist-profile/journalist-profile.component';
import { AddOrEditComponentJournalist } from './journalist-profile/add-or-edit/add-or-edit.component';
import { TopicManagermentComponent } from './topic-managerment/topic-managerment.component';
import { AddOrEditComponentTopic } from './topic-managerment/add-or-edit/add-or-edit.component';
import { NewsroomProfileComponent } from './newsroom-profile/newsroom-profile.component';
import { AddOrEditComponentNewsroomProfile } from './newsroom-profile/add-or-edit/add-or-edit.component';
import { BookOfEditorComponent } from './book-of-editor/book-of-editor.component';
import { CategoriesEditorialOfficeComponent } from './categories-editorial-office/categories-editorial-office.component';
import { NewsPublisherComponent } from './news-publisher/news-publisher.component';
import { NewsAdvComponent } from './news-adv/news-adv.component';
import { VideoComponent } from './video/video.component';
import { AddOrEditVideoComponent } from './video/add-or-edit-video/add-or-edit-video.component';
import { RevenueMagazineComponent } from './revenue-magazine/revenue-magazine.component';
import {NgxDatatableModule} from "@swimlane/ngx-datatable";
import { ImageTidingsComponent } from './image-tidings/image-tidings.component';

@NgModule({
    declarations: [NewsManagermentComponent, AddOrEditComponentNews,
        JournalistProfileComponent, AddOrEditComponentJournalist,
        TopicManagermentComponent, AddOrEditComponentTopic, NewsroomProfileComponent,
        AddOrEditComponentNewsroomProfile, CategoriesEditorialOfficeComponent,
        BookOfEditorComponent, NewsPublisherComponent, NewsAdvComponent, VideoComponent, AddOrEditVideoComponent, RevenueMagazineComponent, ImageTidingsComponent
    ],
    imports: [
        CommonModule,
        NgbModule,
        UiModule,
        FormsModule,
        ReactiveFormsModule,
        NgSelectModule,
        NgxDropzoneModule,
        NgxCurrencyModule,
        Daterangepicker,
        PageTitleModule,
        BlockUIModule.forRoot(),
        NgxPhotoEditorModule,
        LayoutModule,
        NewsManagermentRoutingModule,
        QuillModule.forRoot(),
        NgxDatatableModule,
    ],
})
export class NewsNewsroomsJournalistModule { }
