import {Injectable} from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {SettingModel} from "../../models/models";

@Injectable({
    providedIn: 'root'
})
export class ConfigService {

    constructor(
        private _httpClient: HttpClient,
    ) {
    }

    getListSetting() {
        return this._httpClient.get<any>(`/setting/list`);
    }

    getSettingDetail(id: number | undefined) {
        return this._httpClient.get<any>(`/setting/detail/${id}`)
    }

    saveInfomation(model: SettingModel) {
        let settings: FormData = new FormData();

        if (model.id)
            settings.append('id', model.id.toString());
        if (model.image)
            settings.append('image', model.image);
        if (model.key)
            settings.append('key', model.key);
        if (model.value)
            settings.append('value', JSON.stringify(model.value));
        if (model.type)
            settings.append('type', model.type);
        if (model.title)
            settings.append('title', model.title);
        if (model.fileData)
            settings.append('fileData', model.fileData, model.fileData.name);

        return this._httpClient.post<any>(`/setting/update/${model.id}`, settings);
    }
}
