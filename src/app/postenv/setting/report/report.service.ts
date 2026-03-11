import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { PageModel } from '../../models/models';
import { ModelDataReport } from '../../models/report';

@Injectable({
  providedIn: 'root'
})
export class ReportService {

  constructor(
    private _http: HttpClient
  ) {

  }

  getRevenueByMonth(model: any) {
    let params = new HttpParams();
    if (model.fromDate) {
      params = params.append('fromDate', model.fromDate);
    }
    if (model.toDate) {
      params = params.append('toDate', model.toDate);
    }
    return this._http.get<any>(`/turnover/turnover-by-month`, { params });
  }

  getRevenueByPackage(model: any) {
    let params = new HttpParams();
    if (model.fromDate) {
      params = params.append('fromDate', model.fromDate);
    }
    if (model.toDate) {
      params = params.append('toDate', model.toDate);
    }
    return this._http.get<any>(`/turnover/turnover-by-package`, { params });
  }

  getDataTurnoverMonthByPackage(model: PageModel) {
    let params = new HttpParams();
    if (model.fromDate) {
      params = params.append('fromDate', model.fromDate);
    }
    if (model.toDate) {
      params = params.append('toDate', model.toDate);
    }
    if (model.page) {
      params = params.append('page', model.page);
    }
    if (model.pageSize) {
      params = params.append('pageSize', model.pageSize);
    }
    if (model.keyWord) {
      params = params.append('keyWord', model.keyWord);
    }
    return this._http.get<any>(`/turnover/turnover-month-by-package`, { params });
  }

  exportFileTurnoverByMonth(model: any) {
    let params = new HttpParams();
    if (model.fromDate) {
      params = params.append('fromDate', model.fromDate);
    }
    if (model.toDate) {
      params = params.append('toDate', model.toDate);
    }
    return this._http.get<any>(`/turnover/export-turnover-month-by-package`, { params });
  }

  exportFileTurnoverByPackage(model: any) {
    let params = new HttpParams();
    if (model.fromDate) {
      params = params.append('fromDate', model.fromDate);
    }
    if (model.toDate) {
      params = params.append('toDate', model.toDate);
    }
    return this._http.get<any>(`/home/export-number-user-using-package`, { params });
  }

  getCountUserPackage(model: any) {
    let params = new HttpParams();
    if (model.fromDate) {
      params = params.append('fromDate', model.fromDate);
    }
    if (model.toDate) {
      params = params.append('toDate', model.toDate);
    }
    return this._http.get<any>(`/turnover/count-user-of-package`, { params });
  }

}
