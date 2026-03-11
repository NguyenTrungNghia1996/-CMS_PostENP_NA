import {HttpClient, HttpParams} from '@angular/common/http';
import {Injectable} from '@angular/core';
import {PackageModel, PageModel} from '../models/models';

@Injectable({
    providedIn: 'root'
})
export class NewsNewsroomsJournalistService {

    constructor(
        private _httpClient: HttpClient
    ) {
    }

    getListNews(model: any) {
        let params = new HttpParams();
        if (model.page) {
            params = params.append('page', `${model.page}`);
        }
        if (model.pageSize) {
            params = params.append('pageSize', `${model.pageSize}`);
        }
        if (model.keyWord) {
            params = params.append('keyWord', `${model.keyWord}`);
        }
        return this._httpClient.get<any>(`/tidings/list`, {params});
    }

    deleteNews(id: number) {
        return this._httpClient.delete<any>(`/tidings/delete/${id}`,);
    }

    onAddOrEditNews(model: any) {
        const formData: FormData = new FormData();
        if (model.id) {
            formData.append('id', model.id.toString());
        }
        ;
        if (model.title) {
            formData.append('title', model.title);
        }
        ;
        if (model.description) {
            formData.append('description', model.description);
        }
        ;
        if (model.image) {
            formData.append('image', model.image);
        }
        ;
        if (model.content) {
            formData.append('content', model.content);
        }
        ;
        if (model.categoriesIds) {
            formData.append('categoriesIds', JSON.stringify(model.categoriesIds));
        }
        ;
        if (model.isActive) {
            formData.append('isActive', model.isActive);
        }
        ;
        if (model.fileData) {
            formData.append('fileData', model.fileData as Blob);
        }
        ;
        if (model.isHot) {
            formData.append('isHot', model.isHot);
        }
        ;
        return this._httpClient.post<any>(`/tidings/add-or-edit`, formData);
    }

    getDetailNews(id: number) {
        return this._httpClient.get<any>(`/tidings/detail/${id}`,);
    }

    setActiveNews(id: number, status: boolean) {
        let params = new HttpParams();
        if (status) {
            params = params.append('status', status);
        }
        return this._httpClient.get<any>(`/tidings/set-active/${id}`, {params});
    }

    setHotNews(id: number, status: boolean) {
        let params = new HttpParams();
        if (status) {
            params = params.append('status', status);
        }
        return this._httpClient.get<any>(`/tidings/set-hot/${id}`, {params});
    }

    onAddOrEditJournalist(model: any) {
        const formData: FormData = new FormData();
        if (model.id) {
            formData.append('id', model.id.toString());
        }
        ;
        if (model.fullName) {
            formData.append('fullName', model.fullName);
        }
        ;
        if (model.phone) {
            formData.append('phone', model.phone);
        }
        ;
        if (model.email) {
            formData.append('email', model.email);
        }
        ;
        if (model.address) {
            formData.append('address', model.address);
        }
        ;
        if (model.birthDay) {
            formData.append('birthDay', model.birthDay);
        }
        ;
        if (model.image) {
            formData.append('image', model.image);
        }
        ;
        if (model.fileData) {
            formData.append('fileData', model.fileData as Blob);
        }
        ;
        if (model.description) {
            formData.append('description', model.description);
        }
        ;
        if (model.order) {
            formData.append('order', model.order);
        }
        ;
        return this._httpClient.post<any>(`/jounarlist/add-or-edit`, formData);
    }


    getListJounarlist(model: any) {
        let params = new HttpParams();
        if (model.page) {
            params = params.append('page', `${model.page}`);
        }
        if (model.pageSize) {
            params = params.append('pageSize', `${model.pageSize}`);
        }
        if (model.keyWord) {
            params = params.append('keyWord', `${model.keyWord}`);
        }
        return this._httpClient.get<any>(`/jounarlist/list`, {params});
    }

    deleteJournalist(id: number) {
        return this._httpClient.delete<any>(`/jounarlist/delete/${id}`);
    }

    getDetailJounarlist(idJournalist: number) {
        return this._httpClient.get<any>(`/jounarlist/detail/${idJournalist}`);
    }

    getListTopic(model: any) {
        let params = new HttpParams();
        if (model.page) {
            params = params.append('page', `${model.page}`);
        }
        if (model.pageSize) {
            params = params.append('pageSize', `${model.pageSize}`);
        }
        if (model.keyWord) {
            params = params.append('keyWord', `${model.keyWord}`);
        }
        return this._httpClient.get<any>(`/tidings-category/list`, {params});
    }

    addOrEditCategory(model: any) {
        return this._httpClient.post<any>(`/tidings-category/add-or-edit`, model);
    }

    onGetDetailCategory(id: number) {
        return this._httpClient.get<any>(`/tidings-category/detail/${id}`,);
    }

    deleteCategory(id: number) {
        return this._httpClient.delete<any>(`/tidings-category/delete/${id}`,);
    }

    getListCategoryItem() {
        return this._httpClient.get<any>('/tidings-category/listitem')
    }

    getListCategoryEditorialOffice(model: any) {
        let params = new HttpParams();
        if (model.pageNumber) {
            params = params.append('page', `${model.pageNumber}`);
        }
        if (model.pageSize) {
            params = params.append('pageSize', `${model.pageSize}`);
        }
        if (model.keyWord) {
            params = params.append('keyWord', `${model.keyWord}`);
        }
        return this._httpClient.get<any>('/tidings-category-editorial-office/list', {params})
    }

    addOrEditCategoryEditorialOffice(model: any) {
        return this._httpClient.post<any>('/tidings-category-editorial-office/add-or-edit', model)
    }

    getDetailCategoryEditorialOffice(id: number) {
        return this._httpClient.get<any>('/tidings-category-editorial-office/detail/' + id)
    }

    deleteCategoryEditorialOffice(id: number) {
        return this._httpClient.delete<any>('/tidings-category-editorial-office/delete/' + id)
    }

    onUploadFile(file: File): Promise<any> {
        return new Promise((resolve, reject) => {
            const uploadData = new FormData();
            uploadData.append('fileData', file, file.name);
            return this._httpClient.post<any>("/tidings-editorial/upload-image", uploadData)
                .subscribe((response: any) => {
                    resolve(response);
                }, reject);
        });
    }

    getListPublisingOffice(model: any) {
        let params = new HttpParams();
        if (model.pageNumber) {
            params = params.append('page', `${model.pageNumber}`);
        }
        if (model.pageSize) {
            params = params.append('pageSize', `${model.pageSize}`);
        }
        if (model.keyWord) {
            params = params.append('keyWord', `${model.keyWord}`);
        }
        return this._httpClient.get<any>('/tidings-publish-company/list', {params});
    }

    addOrEditPublishingOffice(model: any) {
        let formData = new FormData();
        if (model.id) {
            formData.append('id', model.id);
        }
        ;
        if (model.fileData) {
            formData.append('fileData', model.fileData as Blob);
        }
        ;
        if (model.name) {
            formData.append('name', model.name);
        }
        ;
        if (model.description) {
            formData.append('description', model.description);
        }
        ;
        if (model.image) {
            formData.append('image', model.image);
        }
        ;
        return this._httpClient.post<any>('/tidings-publish-company/add-or-edit', formData);
    }

    getDetailPublishingOffice(id: number) {
        return this._httpClient.get<any>('/tidings-publish-company/detail/' + id);
    }

    deletePublishingOffice(id: number) {
        return this._httpClient.delete<any>('/tidings-publish-company/delete/' + id);
    }

    onUploadFilePublisingOffice(file: File): Promise<any> {
        return new Promise((resolve, reject) => {
            const uploadData = new FormData();
            uploadData.append('fileData', file, file.name);
            return this._httpClient.post<any>("/tidings-publish-company/upload-image", uploadData)
                .subscribe((response: any) => {
                    resolve(response);
                }, reject);
        });
    }

    onUploadFileJournalist(file: File): Promise<any> {
        return new Promise((resolve, reject) => {
            const uploadData = new FormData();
            uploadData.append('fileData', file, file.name);
            return this._httpClient.post<any>("/tiding-journalist/upload-image", uploadData)
                .subscribe((response: any) => {
                    resolve(response);
                }, reject);
        });
    }

    PV_Send_To_BTV(id: number) {
        return this._httpClient.post<any>(`/tidings/pv-sent-to-btv/${id}`, {});
    }

    BTV_Send_To_Thu_Ky(id: number) {
        return this._httpClient.post<any>(`/tidings/btv-sent-to-thu-ky/${id}`, {});
    }

    Thu_Ky_Send_To_TBT(id: number) {
        return this._httpClient.post<any>(`/tidings/thu-ky-sent-to-tbt/${id}`, {});
    }

    BTV_Duyet_Tin(id: number) {
        return this._httpClient.post<any>(`/tidings/btv-duyet-tin/${id}`, {});
    }

    Thu_Ky_Duyet_Tin(id: number) {
        return this._httpClient.post<any>(`/tidings/thu-ky-duyet-tin/${id}`, {});
    }

    TBT_Xuat_Ban(id: number) {
        return this._httpClient.post<any>(`/tidings/tbt-xuat-ban/${id}`, {});
    }

    BTV_Tu_Choi(id: number, reason: string) {
        let params = new HttpParams()
            .set('id', id.toString())
            .set('reason', reason);
        return this._httpClient.post<any>(`/tidings/btv-tu-choi/${id}`, null, {params});
    }

    Thu_Ky_Tu_Choi(id: number, reason: string) {
        let params = new HttpParams()
            .set('id', id.toString())
            .set('reason', reason);
        return this._httpClient.post<any>(`/tidings/thu-ky-tu-choi/${id}`, null, {params});
    }

    TBT_Ngung_Xuat_Ban(id: number) {
        return this._httpClient.post<any>(`/tidings/tbt-ngung-xuat-ban/${id}`, {});
    }

    addEditAdv(model: any) {
        const formData: FormData = new FormData();

        const names = Object.keys(model);
        names.forEach(name => {
            if (model[name]) {
                if (name == 'dataImage')
                    formData.append(name, model[name] as Blob);
                else
                    formData.append(name, model[name].toString());
            }
        });

        return this._httpClient.post<any>(`/tidings-advertisement/add-or-edit`, formData);
    }

    getListAdv(page: PageModel) {
        let params = new HttpParams();
        page.keyWord = page.keyWord.trim();
        if (page.page)
            params = params.append('page', `${page.page}`);
        if (page.keyWord)
            params = params.append('keyWord', `${page.keyWord}`);
        if (page.pageSize)
            params = params.append('pageSize', `${page.pageSize}`);
        return this._httpClient.get<any>("/tidings-advertisement/list", {params});
    }

    getDetailAdv(id: number) {
        return this._httpClient.get<any>(`/tidings-advertisement/detail/${id}`);
    }

    deleteAdv(id: number) {
        return this._httpClient.delete<any>(`/tidings-advertisement/delete/${id}`);
    }

    getLstCateVideo() {
        return this._httpClient.get<any>(`/tidings-category/get-parents`);
    }

    getLstJournalistVideo() {
        return this._httpClient.get<any>(`/jounarlist/listitem`);
    }

    addOrEditVideo(dataVideo: any) {
        const formData = new FormData();
        if (dataVideo.id) {
            formData.append('id', dataVideo.value.id);
        }
        if (dataVideo.value.title) {
            formData.append('title', dataVideo.value.title);
        }
        if (dataVideo.value.content) {
            formData.append('content', dataVideo.value.content);
        }
        if (dataVideo.value.path) {
            formData.append('path', dataVideo.value.path);
        }
        if (dataVideo.value.categoryIds) {
            formData.append('categoryIds', JSON.stringify(dataVideo.value.categoryIds));
        }
        if (dataVideo.value.journalistIds) {
            formData.append('journalistIds', JSON.stringify(dataVideo.value.journalistIds));
        }
        if (dataVideo.value.thumbnail) {
            formData.append('thumbnail', dataVideo.value.thumbnail);
        }
        if (dataVideo.value.fileData) {
            formData.append('fileData', dataVideo.value.fileData as Blob);
        }
        if (dataVideo.value.fileDataThumbnail) {
            formData.append('fileDataThumbnail', dataVideo.value.fileDataThumbnail as Blob);
        }
        return this._httpClient.post<any>(`/tidings-video/add-or-edit`, formData);
    }

    getLstVideoData(model: any) {
        let params = new HttpParams();
        params = params.append('pageSize', model.pageSize);
        params = params.append('page', model.pageNumber);
        return this._httpClient.get<any>('/tidings-video/list', {params});
    }

    getDetailDataVideo(videoId: number) {
        return this._httpClient.get<any>('/tidings-video/detail/' + videoId);
    }

    deleteVideoData(videoId: any) {
        return this._httpClient.delete<any>('/tidings-video/delete/' + videoId);
    }

    changeIsHotVideo(videoId: number, statusIsHot: any) {
        let params = new HttpParams();
        params = params.append('isHot', statusIsHot)
        return this._httpClient.get<any>('/tidings-video/set-ishot/' + videoId, {params});
    }

    getListRevenueMagazine(page: PageModel) {
        let params = new HttpParams();
        page.keyWord = page.keyWord.trim();
        if (page.page)
            params = params.append('page', `${page.page}`);
        if (page.pageSize)
            params = params.append('pageSize', `${page.pageSize}`);
        if (page.fromDate)
            params = params.append('fromDate', `${page.fromDate}`);
        if (page.toDate)
            params = params.append('toDate', `${page.toDate}`);
        if (page.type)
            params = params.append('type', `${page.type}`);
        if (page.keyWord)
            params = params.append('keyWord', `${page.keyWord}`);

        return this._httpClient.get<any>("/revenue/list-news", {params});
    }

    confirmPayment(id: number) {
        return this._httpClient.get<any>(`/newspaper/confirm-payment-transfer/${id}`);
    }

    getParents(id: any) {
        let params = new HttpParams();
        if (id)
            params = params.append('id', `${id}`);
        return this._httpClient.get<any>(`/tidings-category/get-parents`, {params});
    }
}
