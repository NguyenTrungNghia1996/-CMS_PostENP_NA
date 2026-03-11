import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import moment from 'moment';
import { DaterangepickerConfig } from 'ng2-daterangepicker';
import { ToastrService } from 'ngx-toastr';
import { finalize } from 'rxjs/operators';
import { BreadcrumbItem } from 'src/app/shared/page-title/page-title/page-title.model';
import { environment } from 'src/environments/environment';
import { AccountService } from '../../manager-system/account/account.serice';
import { PageModel } from '../../models/models';
import { MagazineRevenueService } from './magazine-revenue.service';

@Component({
  selector: 'app-magazine-revenue',
  templateUrl: './magazine-revenue.component.html',
  styleUrls: ['./magazine-revenue.component.scss'],
  encapsulation: ViewEncapsulation.None,
})
export class MagazineRevenueComponent implements OnInit {
  pageTitle: BreadcrumbItem[] = [];
  public isAdmin: boolean = false;
  public pagingModel: PageModel = new PageModel();
  public listEditorOffice: Array<[]> = [];
  public date: string = '';
  private yearCurrent = new Date();
  public totalMoney: number = 0;

  public options: any = {
    locale: {
      format: 'DD/MM/YYYY',
      applyLabel: 'Chọn',
      cancelLabel: 'Hủy',
      customRangeLabel: 'Tùy chọn',
      daysOfWeek: ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'],
      monthNames: [
        'Tháng 1', 'Tháng 2', 'Tháng 3', 'Tháng 4', 'Tháng 5', 'Tháng 6',
        'Tháng 7', 'Tháng 8', 'Tháng 9', 'Tháng 10', 'Tháng 11', 'Tháng 12'
      ],
    },
    opens: 'right',
    noDefaultRangeSelected: false,
    language: 'vn',
    autoApply: false,
    minDate: moment(this.yearCurrent).startOf('year'),
    maxDate: new Date
  };
  public apiBase = environment.apiUrl.substring(0, environment.apiUrl.length - 4);

  constructor(
    private _accountService: AccountService,
    private _magazineService: MagazineRevenueService,
    private toarst: ToastrService,
    private daterangepickerOptions: DaterangepickerConfig,
  ) {
    this.daterangepickerOptions.settings = {
      alwaysShowCalendars: false,
      locale: {format: 'DD/MM/YYYY'},
      // minYear: 1901,
      showDropdowns: true,
      // maxYear: parseInt(moment().format('YYYY'),10),
      ranges: {
          'Trong tuần': [moment(this.yearCurrent).startOf('isoWeek'), moment().endOf('isoWeek')],
          'Trong tháng': [moment().startOf('month'), moment().endOf('month')],
          'Quý 1': [moment(`${this.yearCurrent.getFullYear()}-01-01T00:00:00.000`), moment(`${this.yearCurrent.getFullYear()}-03-31T00:00:00.000`)],
          'Quý 2': [moment(`${this.yearCurrent.getFullYear()}-04-01T00:00:00.000`), moment(`${this.yearCurrent.getFullYear()}-06-30T00:00:00.000`)],
          'Quý 3': [moment(`${this.yearCurrent.getFullYear()}-07-01T00:00:00.000`), moment(`${this.yearCurrent.getFullYear()}-09-30T00:00:00.000`)],
          'Quý 4': [moment(`${this.yearCurrent.getFullYear()}-10-01T00:00:00.000`), moment(`${this.yearCurrent.getFullYear()}-12-31T00:00:00.000`)],
          '6 tháng đầu năm': [moment(`${this.yearCurrent.getFullYear()}-01-01T00:00:00.000`), moment(`${this.yearCurrent.getFullYear()}-06-30T00:00:00.000`)],
          '6 tháng cuối năm': [moment(`${this.yearCurrent.getFullYear()}-07-01T00:00:00.000`), moment(`${this.yearCurrent.getFullYear()}-12-31T00:00:00.000`)],
          'Trong năm': [moment(this.yearCurrent).startOf('year'), moment(this.yearCurrent).endOf('year')],
      }
  };

    this.pageTitle = [{ label: 'Doanh thu tạp chí', path: '/', active: true }];
    const user = JSON.parse(localStorage.getItem('currentUser')!);
    this.isAdmin = user.isAdmin;

  }

  ngOnInit(): void {
    this.onGetListRevenueManazine();
    this.onGetListEditorOffice();
  }

  onGetListRevenueManazine() {
    this._magazineService.getListReveneManazine(this.pagingModel).pipe(
      finalize(() => {
      }),
    ).subscribe(
      data => {
        this.totalMoney = data.totalMoney;
        this.pagingModel.result = data.data.result;
        this.pagingModel.firstItemOnPage = data.data.firstItemOnPage;
        this.pagingModel.totalRecords = data.data.totalItemCount;
      }
    );
  }

  public selectedDate(value: any,): void {
    value.start = moment(value.start).format('DD/MM/YYYY');
    value.end = moment(value.end).format('DD/MM/YYYY');
    this.date = `${value.start} - ${value.end}`;
    this.pagingModel.fromDate = value.start;
    this.pagingModel.toDate = value.end;
    this.onGetListRevenueManazine();
  }

  onGetAll() {
    this.pagingModel.fromDate = '';
    this.pagingModel.toDate = '';
    this.date = '';
    this.onGetListRevenueManazine();
  }


  paginate(numberPage: number) {
    this.pagingModel.page = numberPage;
    this.onGetListRevenueManazine();
  }

  onGetListEditorOffice() {
    this._accountService.getListOfficeEditor().pipe(
      finalize(() => {
      }),
    ).subscribe(
      data => {
        this.listEditorOffice = data.data
      }
    );
  }

  onGetExportFile() {
    this._magazineService.onExportFile(this.pagingModel).subscribe(data => {
      this.toarst.success('Export file thành công!', 'Thành công', {
        timeOut: 2000
      });
      window.open(this.apiBase + data.path);
    })
  }
}
