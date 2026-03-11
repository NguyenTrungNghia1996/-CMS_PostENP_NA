import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { PageModel } from '../models/models';

@Injectable({
    providedIn: 'root'
})
export class ManagerCopyrightBookService {

    constructor(private _httpClient: HttpClient) {
    }

    getListBook(page: any) {
        let params = new HttpParams();
        if (page.pageNumber)
            params = params.append('page', `${page.pageNumber}`);
        if (page.keyWord)
            params = params.append('keyWord', `${page.keyWord}`);
        if (page.pageSize)
            params = params.append('pageSize', `${page.pageSize}`);
        if (page.authorId)
            params = params.append('authorId', `${page.authorId}`);
        if (page.publisherId)
            params = params.append('publisherId', `${page.publisherId}`);
        if (page.categoryId)
            params = params.append('categoryId', `${page.categoryId}`);
        return this._httpClient.get<any>("/book/list", { params });
    }

    addOrEdit(model: any) {
        const formData: FormData = new FormData();

        const names = Object.keys(model);
        names.forEach(name => {
            if (model[name]) {
                if (name == 'fileData')
                    formData.append(name, model[name].file as Blob);
                else if (name == 'multiplefileData') {
                    for (var i = 0; i < model[name].length; i++) {
                        formData.append(name, model[name][i] as Blob);
                    }
                } else if (name == 'multipleImage') {
                    for (var i = 0; i < model[name].length; i++) {
                        formData.append(name, model[name][i]);
                    }
                } else if (['categoryIds', 'authorIds'].includes(name))
                    formData.append(name, JSON.stringify(model[name]));
                else
                    formData.append(name, `${model[name]}`);
            }
        });

        return this._httpClient.post<any>(`/book/add-or-edit`, formData);
    }

    onUploadFile() {
    }

    deleteById(id: number) {
        return this._httpClient.delete<any>(`/book/delete/${id}`);
    }

    getDetailById(id: number) {
        return this._httpClient.get<any>(`/book/detail/${id}`);
    }

    getListItemBook() {
        return this._httpClient.get<any>(`/book/listitem`);
    }

    getListAuthor() {
        return this._httpClient.get<any>(`/book-author/listitem`);
    }

    getListPublisher() {
        return this._httpClient.get<any>(`/book-publisher/listitem`);
    }

    getListSubject() {
        return this._httpClient.get<any>(`/book-category/listitem`);
    }

    getListOrderBook(page: any) {
        let params = new HttpParams();
        page.keyWord = page.keyWord.trim();
        if (page.page)
            params = params.append('page', `${page.page}`);
        if (page.pageSize)
            params = params.append('pageSize', `${page.pageSize}`);
        if (page.keyWord)
            params = params.append('keyWord', `${page.keyWord}`);
        if (page.fromDate)
            params = params.append('fromDate', `${page.fromDate}`);
        if (page.toDate)
            params = params.append('toDate', `${page.toDate}`);
        if (page.status !== undefined && page.status !== null)
            params = params.append('status', `${page.status}`);
        return this._httpClient.get<any>(`/book-order/list`, { params });
    }

    confirmOrder(id: any, status: any) {
        return this._httpClient.get<any>(`/book-order/set-status/${id}?status=${status}`);
    }

    onGetExportFile(page: PageModel) {
        let params = new HttpParams();
        page.keyWord = page.keyWord.trim();
        if (page.status)
            params = params.append('status', `${page.status}`);
        if (page.fromDate)
            params = params.append('fromDate', `${page.fromDate}`);
        if (page.toDate)
            params = params.append('toDate', `${page.toDate}`);
        if (page.keyWord)
            params = params.append('keyWord', `${page.keyWord}`);

        return this._httpClient.get<any>(`/book-order/export-excel`, { params });
    }

    getTurnoverByMonth(date: any) {
        let params = new HttpParams();
        if (date.fromDate || date.toDate) {
            params = params.append('fromDate', date.fromDate);
            params = params.append('toDate', date.toDate);
        }
        return this._httpClient.get<any>(`/book-order/turnover-by-month`, { params });
    }

    getTotalTurnoverInMonthByPublisher(date: any) {
        let params = new HttpParams();
        if (date.fromDate || date.toDate) {
            params = params.append('fromDate', date.fromDate);
            params = params.append('toDate', date.toDate);
        }
        return this._httpClient.get<any>(`/book-order/turnover-by-publisher`, { params });
    }

    getDataTurnoverByMonthOfPublisher(date: any, model: any) {
        let params = new HttpParams();
        if (date.fromDate || date.toDate) {
            params = params.append('fromDate', date.fromDate);
            params = params.append('toDate', date.toDate);
        }
        params = params.append('pageNumber', model.pageNumber);
        params = params.append('pageSize', model.pageSize);
        return this._httpClient.get<any>(`/book-order/turnover-month-by-publisher`, { params });
    }

    exportFileTurnover(date: any) {
        let params = new HttpParams();
        if (date.fromDate || date.toDate) {
            params = params.append('fromDate', date.fromDate);
            params = params.append('toDate', date.toDate);
        }
        return this._httpClient.get<any>(`/book-order/export-turnover-month-by-publisher`, { params });
    }

}
