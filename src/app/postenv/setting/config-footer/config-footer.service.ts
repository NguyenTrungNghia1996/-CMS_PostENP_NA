import {Injectable} from '@angular/core';
import {HttpClient, HttpParams} from "@angular/common/http";
import {ConfigFooterModel} from "../../models/config";
import {PageModel} from "../../models/models";

@Injectable({
    providedIn: 'root'
})
export class ConfigFooterService {

    constructor(
        private _http: HttpClient,
    ) {
    }

    addOrEdit(model: ConfigFooterModel) {
        return this._http.post<any>(`/setting_footer/add-or-edit`, model);
    }

    getListConfigFooter(model: PageModel) {
        let params = new HttpParams();
        model.keyWord = model.keyWord.trim();
        if (model.page) {
            params = params.append('page', `${model.page}`);
        }
        if (model.pageSize) {
            params = params.append('pageSize', `${model.pageSize}`);
        }
        if (model.keyWord) {
            params = params.append('keyWord', `${model.keyWord}`);
        }
        return this._http.get<any>(`/setting_footer/list`, {params});
    }

    getDetailById(id: number) {
        return this._http.get<any>(`/setting_footer/detail/${id}`);
    }

    deleteById(id: number) {
        return this._http.delete<any>(`/setting_footer/delete/${id}`);
    }
}
