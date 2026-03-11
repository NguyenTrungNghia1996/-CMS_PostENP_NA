import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { BookOfEditorComponent } from './book-of-editor/book-of-editor.component';
import { CategoriesEditorialOfficeComponent } from './categories-editorial-office/categories-editorial-office.component';
import { AddOrEditComponentJournalist } from './journalist-profile/add-or-edit/add-or-edit.component';
import { JournalistProfileComponent } from './journalist-profile/journalist-profile.component';
import { AddOrEditComponentNews } from './news-managerment/add-or-edit/add-or-edit.component';
import { NewsManagermentComponent } from './news-managerment/news-managerment.component';
import { NewsPublisherComponent } from './news-publisher/news-publisher.component';
import { AddOrEditComponentNewsroomProfile } from './newsroom-profile/add-or-edit/add-or-edit.component';
import { NewsroomProfileComponent } from './newsroom-profile/newsroom-profile.component';
import { AddOrEditComponentTopic } from './topic-managerment/add-or-edit/add-or-edit.component';
import { TopicManagermentComponent } from './topic-managerment/topic-managerment.component';
import { NewsAdvComponent } from "./news-adv/news-adv.component";
import { VideoComponent } from './video/video.component';
import { AddOrEditVideoComponent } from './video/add-or-edit-video/add-or-edit-video.component';
import { RevenueMagazineComponent } from "./revenue-magazine/revenue-magazine.component";
import { ImageTidingsComponent } from './image-tidings/image-tidings.component';


const routes: Routes = [
    { path: 'news-managerment', component: NewsManagermentComponent },
    { path: 'news-managerment/add', component: AddOrEditComponentNews },
    { path: 'news-managerment/update/:id', component: AddOrEditComponentNews },
    { path: 'topic-managerment', component: TopicManagermentComponent },
    { path: 'topic-managerment/add', component: AddOrEditComponentTopic },
    { path: 'topic-managerment/update/:id', component: AddOrEditComponentTopic },
    { path: 'newsroom-profile', component: NewsroomProfileComponent },
    { path: 'newsroom-profile/add', component: AddOrEditComponentNewsroomProfile },
    { path: 'newsroom-profile/update/:id', component: AddOrEditComponentNewsroomProfile },
    { path: 'journalist-profile', component: JournalistProfileComponent },
    { path: 'journalist-profile/add', component: AddOrEditComponentJournalist },
    { path: 'journalist-profile/update/:id', component: AddOrEditComponentJournalist },
    { path: 'book-of-editor', component: BookOfEditorComponent },
    { path: 'category-editorial-office', component: CategoriesEditorialOfficeComponent },
    { path: 'publishing-office', component: NewsPublisherComponent },
    { path: 'news-adv', component: NewsAdvComponent },
    { path: 'video', component: VideoComponent },
    { path: 'video/add', component: AddOrEditVideoComponent },
    { path: 'video/update/:id', component: AddOrEditVideoComponent },
    { path: 'revenue-magazine', component: RevenueMagazineComponent },
    { path: 'image-tidings-management', component: ImageTidingsComponent },

    { path: '', redirectTo: "news-newsroom-journalists", pathMatch: 'full' },

];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class NewsManagermentRoutingModule {
}
