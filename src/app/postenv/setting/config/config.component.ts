import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { ConfigService } from "./config.service";
import { finalize } from "rxjs/operators";
import { SettingModel, SettingValue } from "../../models/models";
import { ToastrService } from "ngx-toastr";

@Component({
    selector: 'app-config',
    templateUrl: './config.component.html',
    styleUrls: ['./config.component.scss'],
    encapsulation: ViewEncapsulation.None
})
export class ConfigComponent implements OnInit {
    public currentSetting: SettingModel = new SettingModel();
    public listSettings: any;
    public dateInMonth = Array(30).fill(1).map((x, i) => i + 1);

    constructor(
        private _configService: ConfigService,
        private _toastr: ToastrService,
    ) {
    }

    ngOnInit(): void {
        this.getTabs();
    }

    getTabs() {
        this._configService.getListSetting().pipe(
            finalize(() => {
            }),
        ).subscribe(
            data => {
                this.currentSetting = data.data[0];
                this.listSettings = data.data;
                this.getDetail(this.currentSetting.id);
            }
        );
    }

    getDetail(id: number | undefined) {
        this._configService.getSettingDetail(id).pipe(
            finalize(() => {
            }),
        ).subscribe(
            data => {
                this.currentSetting = data.data;
                this.currentSetting.value = this.groupByType(JSON.parse(data.data.value));
            }
        );
    }

    // @ts-ignore
    groupByType(array) {
        // @ts-ignore
        return array.reduce((r, a) => {
            r[a.module] = r[a.module] || [];
            r[a.module].push(a);
            return r;
        }, Object.create(null));
    }

    // @ts-ignore
    getJsonArrayFromGroupObj(obj) {
        var lsModule = Object.keys(obj);
        // @ts-ignore
        var arrVl = [];
        lsModule.forEach(e => {
            // @ts-ignore
            arrVl = arrVl.concat(obj[e]);
        });
        // @ts-ignore
        return arrVl;
    }

    onSubmit() {
        this.currentSetting.value = this.getJsonArrayFromGroupObj(this.currentSetting.value);
        return this._configService.saveInfomation(this.currentSetting).pipe(
            finalize(() => {
            }),
        ).subscribe(
            data => {
                this._toastr.success(`${data.message}`, 'Thành công', {
                    toastClass: 'toast ngx-toastr',
                    closeButton: true
                });
                this.currentSetting.value = this.groupByType(this.currentSetting.value);
            }
        );
    }
}
