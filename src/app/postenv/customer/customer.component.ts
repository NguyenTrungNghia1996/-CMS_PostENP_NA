import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { Router } from '@angular/router';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ToastrService } from 'ngx-toastr';
import { BreadcrumbItem } from 'src/app/shared/page-title/page-title/page-title.model';
import { PageModelCustomer } from '../models/customer.model';
import { CustomerService } from './customer.service';
import { finalize } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import Swal from 'sweetalert2';
import { ManagerPackageService } from '../manager-package/manager-package.service';
import { PageModel } from '../models/models';
import moment from 'moment';
import { DaterangepickerConfig } from "ng2-daterangepicker";

@Component({
    selector: 'app-customer',
    templateUrl: './customer.component.html',
    styleUrls: ['./customer.component.scss'],
    encapsulation: ViewEncapsulation.None,
})
export class CustomerComponent implements OnInit {
    public listDataCustomer: PageModelCustomer = new PageModelCustomer();
    public baseUrl = environment.apiUrl.substring(0, environment.apiUrl.length - 4);
    public pageTitle: BreadcrumbItem[] = [];
    public idCustomer: number = 0;
    public nameCustomer: string = '';
    public listEditorOffice: Array<[]> = [];
    public packageByUsers: PageModel = new PageModel();
    public newspaperByUsers: PageModel = new PageModel();
    typeListItem = [
        { text: "Cá nhân", value: 1 },
        { text: "Doanh nghiệp", value: 2 },
        { text: "Học sinh", value: 3 },
        { text: "Trường học", value: 4 }
    ];

    public date: string = '';
    private yearCurrent = new Date();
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

    constructor(
        private _router: Router,
        private _toastr: ToastrService,
        private _modalService: NgbModal,
        private _customerService: CustomerService,
        private _packageService: ManagerPackageService,
        private daterangepickerOptions: DaterangepickerConfig,
    ) {
        this.daterangepickerOptions.settings = {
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
        this.pageTitle = [{ label: 'Quản lý bạn đọc', path: '/', active: true }];

    }

    onGetListDataCustom() {
        this._customerService.getListCustomer(this.listDataCustomer)
            .subscribe(
                data => {
                    this.listDataCustomer.result = data.data.result;
                    this.listDataCustomer.firstItemOnPage = data.data.firstItemOnPage;
                    this.listDataCustomer.totalItemCount = data.data.totalItemCount;
                }
            );
    }

    onLockCustomerConfirm(customer: any) {
        Swal.fire({
            title: 'Khóa tài khoản bạn đọc',
            text: 'Bạn có muốn khóa tài khoản bạn đọc ' + customer.fullName,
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
                this.onLockCustomer(customer.id);
            }
        });
    }

    onOpenLockCustomerComfirm(customer: any) {
        Swal.fire({
            title: 'Mở khóa tài khoản bạn đọc',
            text: 'Bạn có muốn mở khóa tài khoản bạn đọc',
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
                this.onOpenLockCustomer(customer.id);
            }
        });
    }

    onViewDetailCustomer(content: any, id: any,) {
        this.idCustomer = id;
        this._modalService.open(content, { ariaLabelledBy: 'modal-basic-title', size: 'lg' });
    }

    onLockCustomer(id: number) {
        this._customerService.lockCustomer(id).pipe(
            finalize(() => {
            }),
        ).subscribe(
            data => {
                this._toastr.success('Khóa tài khoản thành công!', 'Thành công', {
                    timeOut: 2000,
                });
                this.onGetListDataCustom();
            }
        );
    }

    onOpenLockCustomer(id: number) {
        this._customerService.openLockCustomer(id).pipe(
            finalize(() => {
            }),
        ).subscribe(
            data => {
                this._toastr.success('Mở khóa tài khoản thành công!', 'Thành công', {
                    timeOut: 2000,
                });
                this.onGetListDataCustom();
            }
        );
    }

    onPageChange(numberPage: number) {
        this.listDataCustomer.pageNumber = numberPage;
        this.onGetListDataCustom();
    }

    onOpenModalRsPassword(content: any, customer: any,) {
        this.idCustomer = customer.id;
        this.nameCustomer = customer.fullName;
        this._modalService.open(content, { ariaLabelledBy: 'modal-basic-title', size: 'md' });
    }

    onGetListEditorOffice() {
        this._packageService.getListOfficeEditor()
            .subscribe(
                data => {
                    this.listEditorOffice = data.data;
                }
            );
    }

    openDetailPayment(modal: any, id: any) {
        this.date = '';
        this.packageByUsers.fromDate = '';
        this.packageByUsers.toDate = '';
        this.idCustomer = id;
        this._modalService.open(modal, { ariaLabelledBy: 'modal-basic-title', size: 'lg' });
        this.onGetPaymentPackageInfo(id)
        this.onGetPaymentNewsInfo(id)
    }

    onGetPaymentPackageInfo(id: number) {
        this._customerService.onGetPackagePaymentByUser(id, this.packageByUsers)
            .subscribe(data => {
                this.packageByUsers.result = data.result;
                this.packageByUsers.firstItemOnPage = data.firstItemOnPage;
                this.packageByUsers.totalRecords = data.totalItemCount;
            });
    }

    onGetPaymentNewsInfo(id: number) {
        this._customerService.onGetNewspaperPaymentByUser(id, this.newspaperByUsers)
            .subscribe(data => {
                this.newspaperByUsers.result = data.result;
                this.newspaperByUsers.firstItemOnPage = data.firstItemOnPage;
                this.newspaperByUsers.totalRecords = data.totalItemCount;
            });
    }

    onPageChangePaymentPackage(numberPage: number) {
        this.packageByUsers.page = numberPage;
        this.onGetPaymentPackageInfo(this.idCustomer);
    }

    onPageChangePaymentNews(numberPage: number) {
        this.newspaperByUsers.page = numberPage;
        this.onGetPaymentNewsInfo(this.idCustomer);
    }

    public selectedDatePackage(value: any): void {
        value.start = moment(value.start).format('DD/MM/YYYY');
        value.end = moment(value.end).format('DD/MM/YYYY');
        this.date = `${value.start} - ${value.end}`;
        this.packageByUsers.fromDate = value.start;
        this.packageByUsers.toDate = value.end;
        this.onGetPaymentPackageInfo(this.idCustomer);
    }

    public selectedDateNews(value: any): void {
        value.start = moment(value.start).format('DD/MM/YYYY');
        value.end = moment(value.end).format('DD/MM/YYYY');
        this.date = `${value.start} - ${value.end}`;
        this.newspaperByUsers.fromDate = value.start;
        this.newspaperByUsers.toDate = value.end;
        this.onGetPaymentNewsInfo(this.idCustomer);
    }

    onGetAllPackage() {
        this.packageByUsers.fromDate = '';
        this.packageByUsers.toDate = '';
        this.date = '';
        this.onGetPaymentPackageInfo(this.idCustomer);
    }

    onGetAllNews() {
        this.newspaperByUsers.fromDate = '';
        this.newspaperByUsers.toDate = '';
        this.date = '';
        this.onGetPaymentNewsInfo(this.idCustomer);
    }

    onExportFile() {
        this._customerService.onExportFile(this.listDataCustomer)
            .subscribe(res => {
                this._toastr.success('Export file thành công!', 'Thành công', {
                    timeOut: 2000
                })
                window.open(this.baseUrl + res.path);
            })
    }


    ngOnInit(): void {
        this.onGetListDataCustom();
        this.onGetListEditorOffice();
    }

    errorHandler($event: any) {
        $event.target.src = '/assets/images/logo/avatar.jpg';
    }
}
