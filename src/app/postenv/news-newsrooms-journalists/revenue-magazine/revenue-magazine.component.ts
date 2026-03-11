import {Component, OnInit, ViewEncapsulation} from '@angular/core';
import {BreadcrumbItem} from "../../../shared/page-title/page-title/page-title.model";
import {PageModel} from "../../models/models";
import moment from 'moment';
import {DaterangepickerConfig} from "ng2-daterangepicker";
import {finalize} from "rxjs/operators";
import {ToastrService} from "ngx-toastr";
import {Router} from "@angular/router";
import {NewsNewsroomsJournalistService} from "../news-newsrooms-journalist.service";
import {NgbModal} from "@ng-bootstrap/ng-bootstrap";
import Swal from "sweetalert2";

@Component({
    selector: 'app-revenue-magazine',
    templateUrl: './revenue-magazine.component.html',
    styleUrls: ['./revenue-magazine.component.scss'],
    encapsulation: ViewEncapsulation.None,
})
export class RevenueMagazineComponent implements OnInit {
    totalMoney: number = 0;
    pageTitle: BreadcrumbItem[] = [];
    pagingModel: PageModel = new PageModel();
    isAdmin: boolean = false;
    date: string = '';
    yearCurrent = new Date();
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

    constructor(
        private daterangepickerOptions: DaterangepickerConfig,
        private toastr: ToastrService,
        private router: Router,
        private _newsNewsroomsJournalistService: NewsNewsroomsJournalistService,
        private _modalService: NgbModal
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
        this.pagingModel.type = 0;
        const user = JSON.parse(localStorage.getItem('currentUser')!);
        this.isAdmin = user.isAdmin;
    }

    getListRevenue(): void {
        this._newsNewsroomsJournalistService.getListRevenueMagazine(this.pagingModel).pipe(
            finalize(() => {
            }),
        ).subscribe(data => {
            this.totalMoney = data.totalMoney;
            this.pagingModel.result = data.data.result;
            this.pagingModel.firstItemOnPage = data.data.firstItemOnPage;
            this.pagingModel.totalRecords = data.data.totalItemCount;
        });
    }

    onGetAll() {
        this.pagingModel.fromDate = '';
        this.pagingModel.toDate = '';
        this.date = '';
        this.getListRevenue();
    }

    public selectedDate(value: any,): void {
        value.start = moment(value.start).format('DD/MM/YYYY');
        value.end = moment(value.end).format('DD/MM/YYYY');
        this.date = `${value.start} - ${value.end}`;
        this.pagingModel.fromDate = value.start;
        this.pagingModel.toDate = value.end;
        this.getListRevenue();
    };

    onConfirm(id: number) {
        this._newsNewsroomsJournalistService.confirmPayment(id).pipe(
            finalize(() => {
            }),
        ).subscribe(
            data => {
                this.toastr.success('Duyệt thành công', 'Thành công', {
                    timeOut: 2000,
                });
                this.getListRevenue();
            }
        );
    }

    confirmPayment(item: any) {
        Swal.fire({
            title: 'Duyệt thanh toán',
            text: 'Bạn có muốn duyệt thanh toán tạp chí ' + item.title + ' của ' + item.fullName,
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

    ngOnInit(): void {
        this.pageTitle = [{label: 'Quản lý doanh thu tạp chí', path: '/', active: true}];
        this.getListRevenue();
    }

}
