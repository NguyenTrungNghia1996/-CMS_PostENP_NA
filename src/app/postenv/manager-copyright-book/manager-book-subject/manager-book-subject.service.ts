import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BookSubjectModel } from '../../models/book-subject';
import { PageModel } from '../../models/models';
import { ManagerCopyrightBookModule } from '../manager-copyright-book.module';

@Injectable({
    providedIn: 'root'
})
export class ManagerBookSubjectService {

    constructor(private httpClient: HttpClient) { }
    
    getListItemBookCategory(id?: number) {
        let params = new HttpParams();
        params = params.append('id', `${id}`);

        return this.httpClient.get<any>(`/book-category/get-parents`, {params});
    }

    getListSubject(page: PageModel) {
        let params = new HttpParams();
        page.keyWord = page.keyWord.trim();
        if (page.page)
            params = params.append('page', `${page.page}`);
        if (page.keyWord)
            params = params.append('keyWord', `${page.keyWord}`);
        if (page.pageSize)
            params = params.append('pageSize', `${10000000}`);
            
        return this.httpClient.get<any>("/book-category/list", { params });
    }

    addOrEditSubject(model: any) {
        const formData: FormData = new FormData();

        const names = Object.keys(model);
        names.forEach(name => {
            if (model[name]) {
                if (name == 'fileData')
                    formData.append(name, model[name].file as Blob);
                else
                    formData.append(name, model[name].toString());
            }
        });

        return this.httpClient.post<any>("/book-category/add-or-edit", formData);
    }
    deleteSubject(id: number) {
        return this.httpClient.delete<any>(`/book-category/delete/${id}`);
    }
    detailSubject(id: number) {
        return this.httpClient.get<any>(`/book-category/detail/${id}`);
    }
    getListItem() {
        return this.httpClient.get<any>(`/book-category/listitem`);
    }
}





