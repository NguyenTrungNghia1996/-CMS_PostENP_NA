import {Component, OnInit, ViewEncapsulation} from '@angular/core';
import {BreadcrumbItem} from "../../../shared/page-title/page-title/page-title.model";
import {PageModel} from "../../models/models";
import {environment} from "../../../../environments/environment";
import {ManagerCopyrightBookService} from "../../manager-copyright-book/manager-copyright-book.service";
import {ToastrService} from "ngx-toastr";
import {DaterangepickerConfig} from "ng2-daterangepicker";
import {NgbModal} from "@ng-bootstrap/ng-bootstrap";
import {finalize} from "rxjs/operators";
import Swal from "sweetalert2";
import moment from 'moment';
import {ManagerProductService} from "../manager-product.service";
import {ProductOrderService} from "./product-order.service";

@Component({
    selector: 'app-product-order',
    templateUrl: './product-order.component.html',
    styleUrls: ['./product-order.component.scss'],
    encapsulation: ViewEncapsulation.None
})
export class ProductOrderComponent implements OnInit {

    pageTitle: BreadcrumbItem[] = [];
    pagingModel: PageModel = new PageModel();
    date: string = '';
    yearCurrent = new Date();
    baseUrl = environment.apiUrl.substring(0, environment.apiUrl.length - 4);
    bookDetail: any;
    orderById: any;
    totalPrice: any;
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
        maxDate: new Date(),
        minDate: moment(this.yearCurrent).startOf('year'),
    };
    apiUrl = environment.apiUrl.substring(0, environment.apiUrl.length - 4);

    constructor(
        private _productOrderService: ProductOrderService,
        private _toastr: ToastrService,
        private _daterangepickerOptions: DaterangepickerConfig,
        private _modalService: NgbModal,
    ) {
        this.pageTitle = [{label: 'Quản lý đơn hàng', path: '/', active: true}];
        this._daterangepickerOptions.settings = {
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

    onOpenDialog(content: any, id?: number) {
        this.orderById = this.pagingModel.result.find((item: { id: number | undefined; }) => item.id == id)
        this.bookDetail = this.orderById.orderDetail;
        this.totalPrice = this.orderById.total;
        this._modalService.open(content, {size: "md"});
    }

    getListOrder() {
        this._productOrderService.getListOrderBook(this.pagingModel)
            .pipe(finalize(() => {
            }))
            .subscribe(
                data => {
                    const keySearch = this.pagingModel.keyWord;
                    this.pagingModel.result = data.data.result;
                    this.pagingModel.totalRecords = data.data.totalItemCount;
                    this.pagingModel.firstItemOnPage = data.data.firstItemOnPage;
                    this.pagingModel.page = data.data.pageNumber;
                    this.pagingModel.keyWord = keySearch;
                }
            )
    }

    onGetAll() {
        this.pagingModel.fromDate = '';
        this.pagingModel.toDate = '';
        this.date = '';
        this.getListOrder();
    }

    selectedDate(value: any,): void {
        value.start = moment(value.start).format('DD/MM/YYYY');
        value.end = moment(value.end).format('DD/MM/YYYY');
        this.date = `${value.start} - ${value.end}`;
        this.pagingModel.fromDate = value.start;
        this.pagingModel.toDate = value.end;
        this.getListOrder();
    }

    paginate(numberPage: number) {
        this.pagingModel.page = numberPage;
        this.getListOrder();
    }

    confirm(item: any) {
        Swal.fire({
            title: 'Duyệt đơn hàng',
            text: 'Bạn có muốn duyệt đơn hàng ' + item.code + ' của ' + item.fullName,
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
        this._productOrderService.confirmOrder(id, 2).pipe(
            finalize(() => {
            }),
        ).subscribe(
            data => {
                this._toastr.success('Duyệt thành công', 'Thành công', {
                    timeOut: 2000,
                });
                this.getListOrder();
            }
        );
    }

    rejectOrder(item: any) {
        Swal.fire({
            title: 'Từ chối đơn hàng',
            text: 'Bạn có muốn từ chối đơn hàng ' + item.code + ' của ' + item.fullName,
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
                this.onConfirmReject(item.id);
            }
        });
    }

    onConfirmReject(id: number) {
        this._productOrderService.confirmOrder(id, 3).pipe(
            finalize(() => {
            }),
        ).subscribe(
            data => {
                this._toastr.success('Từ chối thành công', 'Thành công', {
                    timeOut: 2000,
                });
                this.getListOrder();
            }
        );
    }

    submitOrder(item: any) {
        Swal.fire({
            title: 'Xác nhận đơn hàng',
            text: 'Bạn có muốn xác nhận đơn hàng ' + item.code + ' của ' + item.fullName + ' thành công!',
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
                this.onConfirmSubmit(item.id);
            }
        });
    }

    onConfirmSubmit(id: number) {
        this._productOrderService.confirmOrder(id, 99).pipe(
            finalize(() => {
            }),
        ).subscribe(
            data => {
                this.getListOrder();
                this._toastr.success('Xác nhận thành công', 'Thành công', {
                    timeOut: 2000,
                });
            }
        );
    }

    errorHandler($event: any) {
        $event.target.src = '../../../../assets/images/books/book-default.png';
    }

    onGetExportFile() {
        this._productOrderService.onGetExportFile(this.pagingModel).subscribe(data => {
            this._toastr.success('Export file thành công!', 'Thành công', {
                timeOut: 2000
            })
            window.open(this.apiUrl + data.path);
        })
    }

    ngOnInit(): void {
        this.getListOrder();
    }

}
