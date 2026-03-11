import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './core/guards/auth.guard';
import { loggedInUser } from './core/helpers/utils';
import { EventService } from './core/service/event.service';
import { LayoutContainerComponent } from './layout/layout-container.component';

const routes: Routes = [
    {
        canActivate: [AuthGuard],
        component: LayoutContainerComponent,
        path: '',
        loadChildren: () => import('./postenv/home/home.module').then(m => m.HomeModule)
    },
    {
        canActivate: [AuthGuard],
        component: LayoutContainerComponent,
        path: 'editor-office',
        loadChildren: () => import('./postenv/editor-office/editor-office.module').then(m => m.EditorOfficeModule)
    },
    {
        canActivate: [AuthGuard],
        component: LayoutContainerComponent,
        path: 'system',
        loadChildren: () => import('./postenv/manager-system/manager-system.module').then(m => m.ManagerSystemModule)
    },
    {
        canActivate: [AuthGuard],
        component: LayoutContainerComponent,
        path: 'package',
        loadChildren: () => import('./postenv/manager-package/manager-package.module').then(m => m.ManagerPackageModule)
    },
    {
        canActivate: [AuthGuard],
        component: LayoutContainerComponent,
        path: 'news',
        loadChildren: () => import('./postenv/news/news.module').then(m => m.NewsModule)
    },
    {
        canActivate: [AuthGuard],
        component: LayoutContainerComponent,
        path: 'category',
        loadChildren: () => import('./postenv/categories/category.module').then(m => m.CategoryModule)
    },
    {
        canActivate: [AuthGuard],
        component: LayoutContainerComponent,
        path: 'setting',
        loadChildren: () => import('./postenv/setting/setting.module').then(m => m.SettingModule)
    },
    {
        canActivate: [AuthGuard],
        component: LayoutContainerComponent,
        path: 'customer',
        loadChildren: () => import('./postenv/customer/customer.module').then(m => m.CustomerModule)
    },
    {
        canActivate: [AuthGuard],
        component: LayoutContainerComponent,
        path: 'copyright-book',
        loadChildren: () => import('./postenv/manager-copyright-book/manager-copyright-book.module').then(m => m.ManagerCopyrightBookModule)
    },
    {
        canActivate: [AuthGuard],
        component: LayoutContainerComponent,
        path: 'manager-product',
        loadChildren: () => import('./postenv/manager-product/manager-product.module').then(m => m.ManagerProductModule)
    },
    {
        canActivate: [AuthGuard],
        component: LayoutContainerComponent,
        path: 'managerment-school',
        loadChildren: () => import('./postenv/managerment-school/managerment-school.module').then(m => m.ManagermentSchoolModule)
    },
    { path: 'auth', loadChildren: () => import('./auth/auth.module').then(m => m.AuthModule) },
    {
        path: 'maintenance',
        loadChildren: () => import('./pages/extra-pages/maintenance/maintenance.module').then(m => m.MaintenanceModule)
    },
    {
        path: 'error-404',
        loadChildren: () => import('./pages/extra-pages/error404/error404.module').then(m => m.Error404Module)
    },
    {
        path: 'error-500',
        loadChildren: () => import('./pages/extra-pages/error500/error500.module').then(m => m.Error500Module)
    },
    {
        canActivate: [AuthGuard],
        component: LayoutContainerComponent,
        path: 'home',
        loadChildren: () => import('./postenv/home/home.module').then(m => m.HomeModule)
    },
    {
        canActivate: [AuthGuard],
        component: LayoutContainerComponent,
        path: 'news-newsroom-journalists',
        loadChildren: () => import('./postenv/news-newsrooms-journalists/news-newsrooms-journalist.module').then(m => m.NewsNewsroomsJournalistModule)
    },
    { path: '**', redirectTo: 'error-404' },
];

@NgModule({
    imports: [RouterModule.forRoot(routes, { anchorScrolling: 'enabled' })],
    exports: [RouterModule],
    providers: [EventService]
})
export class AppRoutingModule {
}
