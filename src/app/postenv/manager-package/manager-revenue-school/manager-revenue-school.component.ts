import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import moment from 'moment';
import { DaterangepickerConfig } from 'ng2-daterangepicker';
import { ToastrService } from 'ngx-toastr';
import { finalize } from 'rxjs/operators';
import { BreadcrumbItem } from 'src/app/shared/page-title/page-title/page-title.model';
import { environment } from 'src/environments/environment';
import Swal from 'sweetalert2';
import { PageModel } from '../../models/models';
import { ManagerRevenueSchoolService } from './manager-revenue-school.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AccountService } from '../../manager-system/account/account.serice';

@Component({
  selector: 'app-manager-revenue-school',
  templateUrl: './manager-revenue-school.component.html',
  styleUrls: ['./manager-revenue-school.component.scss'],
  encapsulation: ViewEncapsulation.None
})
export class ManagerRevenueSchoolComponent implements OnInit {
  totalMoney: number = 0;
  pageTitle: BreadcrumbItem[] = [];
  pagingModel: PageModel = new PageModel();
  date: string = '';
  fromToDate: string = '';
  yearCurrent = new Date();
  isAdmin: boolean = false;
  options: any = {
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

  listEditorOffice: Array<[]> = [];
  apiUrl = environment.apiUrl.substring(0, environment.apiUrl.length - 4);
  queryDRInfo: any = {};
  idCustomer: any;
  formDataImport: FormGroup;
  dataUpload: any = [];

  constructor(
      private readonly _revenueSchoolService: ManagerRevenueSchoolService,
      private readonly _daterangepickerOptions: DaterangepickerConfig,
      private readonly _accountService: AccountService,
      private readonly _toastr: ToastrService,
      private readonly _modalService: NgbModal,
      private readonly _formBuilder: FormBuilder,
  ) {
      this.formDataImport = this._formBuilder.group({
          fileData: [null, [Validators.required]],
          startDataLocation: [18, [Validators.required]],
          endDataLocation: [22, [Validators.required]],
          startDate: [null, [Validators.required]],
          endDate: [null, [Validators.required]],
          fromToDate: [null],
          fromToDateRange: [null],
      });

      this._daterangepickerOptions.settings = {
          alwaysShowCalendars: false,
          locale: { format: 'DD/MM/YYYY' },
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
      this.pagingModel.pageSize = 15;
      this.pagingModel.type = 0;
      const user = JSON.parse(localStorage.getItem('currentUser')!);
      this.isAdmin = user.isAdmin;
  }


  getListRevenue(): void {
      this._revenueSchoolService.getListRevenueSchool(this.pagingModel)
      .subscribe(res => {
          this.totalMoney = res.totalMoney;
          this.pagingModel.result = res.data.result;
          this.pagingModel.firstItemOnPage = res.data.firstItemOnPage;
          this.pagingModel.totalRecords = res.data.totalItemCount;
          if (this.pagingModel.result) {
              this.pagingModel.result.forEach((x: any) => {
                  if (x.editorialName.length > 1) {
                      x.editorialName = 'Cơ quan báo chí'
                  }
              });
          }
      });
  }

  onGetAll() {
      this.pagingModel.fromDate = '';
      this.pagingModel.toDate = '';
      this.date = '';
      this.getListRevenue();
  }

  
  onRemoveFromToDate() {
      this.formDataImport.controls.startDate.setValue(null);
      this.formDataImport.controls.endDate.setValue(null);
      this.fromToDate = '';
  }

  public selectedDate(value: any,): void {
      value.start = moment(value.start).format('DD/MM/YYYY');
      value.end = moment(value.end).format('DD/MM/YYYY');
      this.date = `${value.start} - ${value.end}`;
      this.pagingModel.fromDate = value.start;
      this.pagingModel.toDate = value.end;
      this.getListRevenue();
  };

  selectedCompareDate(value: any,): void {
      value.start = moment(value.start).format('DD/MM/YYYY');
      value.end = moment(value.end).format('DD/MM/YYYY');
      this.formDataImport.controls.startDate.setValue(value.start);
      this.formDataImport.controls.endDate.setValue(value.end);
      this.fromToDate = `${value.start} - ${value.end}`;
  };

  paginate(numberPage: number) {
      this.pagingModel.page = numberPage;
      this.getListRevenue();
  };

  onGetListEditorOffice() {
      this._accountService.getListOfficeEditor().pipe(
          finalize(() => {
          }),
      ).subscribe(
          data => {
              this.listEditorOffice = data.data;
          }
      );
  };

  onGetExportFile() {
      this._revenueSchoolService.onGetExportFile(this.pagingModel)
      .subscribe(data => {
          this._toastr.success('Export file thành công!', 'Thành công', {
              timeOut: 2000
          })
          window.open(this.apiUrl + data.path);
      })
  }

  onViewQueryDR(content: any, id: number) {
      this._revenueSchoolService.getQueryDRInfo(id)
          .subscribe(res => {
              if (res && res.length > 0) {
                  for (let i = 0; 0 < res.length; i++) {
                      const arr = res[i].split("=")
                      this.queryDRInfo[arr[0]] = arr[1];
                  }
              }
              this.queryDRInfo = res;
          });

      this._modalService.open(content, { ariaLabelledBy: 'modal-basic-title', size: 'lg' });
  }

  confirmPayment(item: any) {
      Swal.fire({
          title: 'Duyệt thanh toán',
          text: 'Bạn có muốn duyệt thanh toán gói ' + item.name + ' của ' + item.fullName,
          icon: 'warning',
          showCancelButton: true,
          confirmButtonColor: '#3085d6',
          cancelButtonColor: '#d33',
          cancelButtonText: 'Hủy bỏ',
          confirmButtonText: 'Đồng ý',
          customClass: {
              confirmButton: 'btn btn-primary',
              cancelButton: 'btn btn-danger ml-1'
          }
      }).then((result: { isConfirmed: any; }) => {
          if (result.isConfirmed) {
              this.onConfirm(item.id);
          }
      });
  }

  onConfirm(id: number) {
      this._revenueSchoolService.confirmPayment(id)
      .subscribe(res => {
              this._toastr.success('Duyệt thành công', 'Thành công', {
                  timeOut: 2000,
              });
              this.getListRevenue();
          }
      );
  }

  onViewDetailCustomer(content: any, id: any,) {
      this.idCustomer = id;
      this._modalService.open(content, { ariaLabelledBy: 'modal-basic-title', size: 'lg' });

  }

  openDialogUpload(content: any) {
      this.formDataImport.controls.fileData.setValue(null);
      this.dataUpload = [];
      this._modalService.open(content, { ariaLabelledBy: 'modal-basic-title', size: 'xl', modalDialogClass: 'full-width' });
  }

  onUploadFileRevenue() {
      this._revenueSchoolService.UploadFileRevenue(this.formDataImport.value)
          .subscribe(res => {
              this.dataUpload = res;
          });
  }

  onSelect(event: any) {
      const file = event.target.files[0];
      // Kiểm tra xem dữ liệu file đẩy lên có quá 10Mb hay không
      if (file > 10 * 1048576) {
          this._toastr.error('File đẩy lên không quá 10Mb', 'Lỗi', {
              timeOut: 2000,
          });

          return;
      }

      this.formDataImport.controls.fileData.setValue(file);
  }

  exportFileUpload() {
      this._revenueSchoolService.ExportFileUpload(this.dataUpload)
          .subscribe(res => {
              this._toastr.success('Export file thành công!', 'Thành công', {
                  timeOut: 2000
              });
              window.open(this.apiUrl + res.path);
          });
  }

  ngOnInit(): void {
      this.pageTitle = [{ label: 'Quản lý doanh thu gói', path: '/', active: true }];
      this.getListRevenue();
      this.onGetListEditorOffice();
  }
}
