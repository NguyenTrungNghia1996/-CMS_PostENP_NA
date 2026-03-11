import {Component, OnInit, ViewEncapsulation} from '@angular/core';
import {BreadcrumbItem} from "../../../shared/page-title/page-title/page-title.model";
import {PageModel} from "../../models/models";
import moment from 'moment';
import {DaterangepickerConfig} from "ng2-daterangepicker";
import {finalize} from "rxjs/operators";
import {PaymentRequestService} from "./payment-request.service";
import Swal from "sweetalert2";
import {ToastrService} from "ngx-toastr";
import { environment } from 'src/environments/environment';

@Component({
    selector: 'app-payment-request',
    templateUrl: './payment-request.component.html',
    styleUrls: ['./payment-request.component.scss'],
    encapsulation: ViewEncapsulation.None,
})
export class PaymentRequestComponent implements OnInit {
    pageTitle: BreadcrumbItem[] = [];
    public pagingModel: PageModel = new PageModel();
    public totalMoney: number = 0;
    public date: string = '';
    private yearCurrent = new Date();
    public isSpam: boolean = false;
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
        maxDate: new Date(),
        minDate: moment(this.yearCurrent).startOf('year'),
    };
    public apiBase = environment.apiUrl.substring(0, environment.apiUrl.length - 4);

    constructor(
        private daterangepickerOptions: DaterangepickerConfig,
        private _paymentRequestService: PaymentRequestService,
        private toastr: ToastrService,
    ) {
        this.pageTitle = [{label: 'Quản lý thanh toán', path: '/', active: true}];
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
    }

    ngOnInit(): void {
        this.listRequest();
    }

    onGetAll() {
        this.pagingModel.fromDate = '';
        this.pagingModel.toDate = '';
        this.date = '';
        this.listRequest();
    }

    public selectedDate(value: any,): void {
        value.start = moment(value.start).format('DD/MM/YYYY');
        value.end = moment(value.end).format('DD/MM/YYYY');
        this.date = `${value.start} - ${value.end}`;
        this.pagingModel.fromDate = value.start;
        this.pagingModel.toDate = value.end;
        this.listRequest();
    }

    listRequest(): void {
        this.pagingModel.spam = this.isSpam;
        this._paymentRequestService.getListRequest(this.pagingModel).pipe(
            finalize(() => {
            }),
        ).subscribe(data => {
            const keySearch = this.pagingModel.keyWord;
            this.pagingModel.result = data.data.result;
            this.pagingModel.firstItemOnPage = data.data.firstItemOnPage;
            this.pagingModel.totalRecords = data.data.totalItemCount;
            this.pagingModel.keyWord = keySearch;
        });
    }

    paginate(numberPage: number) {
        this.pagingModel.page = numberPage;
        this.listRequest();
    }

    confirmPayment(item: any) {
        Swal.fire({
            title: 'Duyệt thanh toán',
            text: 'Bạn có muốn duyệt thanh toán gói ' + item.packageName + ' của ' + item.fullName,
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
        this._paymentRequestService.confirmPayment(id).pipe(
            finalize(() => {
            }),
        ).subscribe(
            data => {
                this.toastr.success('Duyệt thành công', 'Thành công', {
                    timeOut: 2000,
                });
                this.listRequest();
            }
        );
    }

    onGetExportFile() {
        this._paymentRequestService.onExportFile(this.pagingModel).subscribe(data => {
          this.toastr.success('Export file thành công!', 'Thành công', {
            timeOut: 2000
          });
          window.open(this.apiBase + data.path);
        })
      }
}
