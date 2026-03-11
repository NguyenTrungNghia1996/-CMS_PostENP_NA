import {HttpClient, HttpParams} from '@angular/common/http';
import {Injectable} from '@angular/core';
import {GenerateKeyModel, PackageModel, PageModel} from '../models/models';

@Injectable({
    providedIn: 'root'
})
export class ManagerPackageService {

    constructor(
        private httpClient: HttpClient
    ) {
    }

    getListPackage(page: PageModel) {
        let params = new HttpParams();
        page.keyWord = page.keyWord.trim();
        if (page.page)
            params = params.append('page', `${page.page}`);
        if (page.keyWord)
            params = params.append('keyWord', `${page.keyWord}`);
        if (page.pageSize)
            params = params.append('pageSize', `${page.pageSize}`);
        if (page.editorialOfficeId)
            params = params.append('editorialOfficeId', `${page.editorialOfficeId}`);
        if (page.type)
            params = params.append('type', `${page.type}`);
        return this.httpClient.get<any>("/package/list", {params});
    }

    addOrEdit(model: any) {
        const formData: FormData = new FormData();

        const names = Object.keys(model);
        names.forEach(name => {
            if (model[name]) {
                if (name == 'fileData')
                  formData.append(name, model[name] as Blob);
                else if (['categoriesIds', 'authorIds', 'editorialIds', 'eventIds'].includes(name))
                  formData.append(name, JSON.stringify(model[name]));
                else
                  formData.append(name, `${model[name]}`);
              }
        })

        return this.httpClient.post<any>(`/package/add-or-edit`, formData);
    }

    deleteById(id: number) {
        return this.httpClient.delete<any>(`/package/delete/${id}`);
    }

    getDetailById(id: number) {
        return this.httpClient.get<any>(`/package/detail/${id}`);
    }

    getListItemPackage() {
        return this.httpClient.get<any>(`/package/listitem`);
    }

    getListItemPackageByOffice() {
        return this.httpClient.get<any>(`/package/listitem-by-office`);
    }

    getListItemPayment() {
        return this.httpClient.get<any>(`/payment/listitem`);
    }

    getListOfficeEditor() {
        return this.httpClient.get<any>(`/editorial-office/listitem`);
    }

    setTrialPackage(id: number, status: boolean) {
        let params = new HttpParams();
        if (status)
            params = params.append('status', `${status}`);
        return this.httpClient.get<any>(`/package/set-trial/${id}`, {params});
    }

    onAcceptPackage(id: number, status: boolean) {
        let params = new HttpParams();
        if (status)
            params = params.append('status', `${status}`);
        return this.httpClient.get<any>(`/package/set-status/${id}`, {params});
    }

    onRefusePackage(id: number, status: boolean) {
        let params = new HttpParams();
        if (status)
            params = params.append('status', `${status}`);
        return this.httpClient.get<any>(`/package/set-status/${id}`, {params});
    }

    onActivePackage(id: number, statusActive: boolean) {
        let params = new HttpParams();
        if (statusActive)
            params = params.append('active', `${statusActive}`);
        return this.httpClient.get<any>(`/package/set-active/${id}`, {params});
    }

    onStopActive(id: number, statusActive: boolean) {
        let params = new HttpParams();
        if (statusActive)
            params = params.append('active', `${statusActive}`);
        return this.httpClient.get<any>(`/package/set-active/${id}`, {params});
    }

    sendPackage(id: number) {
        return this.httpClient.get<any>(`/package/send-status/${id}`,);
    }

    getDetailRevenue(id: number, page: PageModel) {
        let params = new HttpParams();

        if (page.page)
            params = params.append('page', `${page.page}`);
        if (page.pageSize)
            params = params.append('pageSize', `${page.pageSize}`);
        if (page.fromDate)
            params = params.append('fromDate', `${page.fromDate}`);
        if (page.toDate)
            params = params.append('toDate', `${page.toDate}`);

        return this.httpClient.get<any>(`/revenue/by-package/${id}`, {params});
    }

    onGetListAccountOfCard() {
        return this.httpClient.get<any>(`/user-generate/listitem`);
    }

    onGenerateKey(id: number, model: GenerateKeyModel) {
        let params = new HttpParams();

        if (model.timePackage)
            params = params.append('timePackage', `${model.timePackage}`);
        if (model.amount)
            params = params.append('amount', `${model.amount}`);
            if (model.type)
                params = params.append('type', `${model.type}`);

        return this.httpClient.post<any>(`/package/generate-key/${id}`, {}, {params});
    }

    onGetPackageKey(id: number, page: PageModel) {
        let params = new HttpParams();
        if (page)
            params = params.append('page', `${page.pageNumber}`);
        if (page.pageSize)
            params = params.append('pageSize', `${page.pageSize}`);
        if (page)
            params = params.append('keyWord', `${page.keyWord}`);
        if (page.fromDate)
            params = params.append('fromDate', `${page.fromDate}`);
        if (page.toDate)
            params = params.append('toDate', `${page.toDate}`);
        return this.httpClient.get<any>(`/package/key-by-package/${id}`, {params});
    }

    onExport(id: number) {
        return this.httpClient.get<any>(`/package/export-key-by-package/${id}`);
    }

    
    onShow(id: number) {
        return this.httpClient.post<any>(`/package/set-show/${id}`, id);
    }
}



