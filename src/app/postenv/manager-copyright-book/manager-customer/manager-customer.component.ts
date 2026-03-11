import { Component, OnInit, ViewEncapsulation } from "@angular/core";
import { Router } from "@angular/router";
import { NgbModal } from "@ng-bootstrap/ng-bootstrap";
import moment from "moment";
import { BreadcrumbItem } from "src/app/shared/page-title/page-title/page-title.model";
import { environment } from "src/environments/environment";
import { PageModel } from "../../models/models";
import { ManagerCustomerService } from "./manager-customer.service";

@Component({
  selector: "app-manager-customer",
  templateUrl: "./manager-customer.component.html",
  styleUrls: ["./manager-customer.component.scss"],
  encapsulation: ViewEncapsulation.None
})
export class ManagerCustomerComponent implements OnInit {
  pageTitle: BreadcrumbItem[] = [];
  pagingModel: PageModel = new PageModel();
  bookByUserModel: PageModel = new PageModel();
  baseUrl = environment.apiUrl.substring(0, environment.apiUrl.length - 4);
  currentModel: any = {};
  idCustomer: number = 0;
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

  constructor (
    private _bookCustomerService: ManagerCustomerService,
    private _modalService: NgbModal,
  ) {
    this.pageTitle = [
      { label: "Quản lý khách hàng mua sách", path: "/", active: true },
    ];
  }

  getListBookCustomer() {
    this.pagingModel.keyWord = this.pagingModel.keyWord.trim();
    this._bookCustomerService
      .getListBookCustomer(this.pagingModel)
      .subscribe((data) => {
        const keySearch = this.pagingModel.keyWord;
        this.pagingModel = data.data;
        this.pagingModel.keyWord = keySearch;
        this.pagingModel.firstItemOnPage = data.data.firstItemOnPage;
        this.pagingModel.totalRecords = data.data.totalItemCount;
      });
  }

  errorHandler($event: any) {
    $event.target.src = '/assets/images/logo/avatar.jpg';
  }

  onViewDetailCustomer(content: any, id: any,) {
    this.idCustomer = id;
    this._modalService.open(content, {ariaLabelledBy: 'modal-basic-title', size: 'lg'});
  }

  onOpenModalRsPassword(content: any, customer: any,) {
    this.currentModel = customer;
    this._modalService.open(content, { ariaLabelledBy: 'modal-basic-title', size: 'md' });
  }

  onPageChange(numberPage: number) {
    this.pagingModel.pageNumber = numberPage;
    this.getListBookCustomer();
  }

  openDetailPayment(modal: any, id: any) {
    this.date = '';
    this.bookByUserModel.fromDate = '';
    this.bookByUserModel.toDate = '';
    this.idCustomer = id;
    this._modalService.open(modal, {ariaLabelledBy: 'modal-basic-title', size: 'xl'});
    this.onGetPaymentBookInfo(id)
  }

  onGetPaymentBookInfo(id: number) {
    this._bookCustomerService.onGetBookPaymentByUser(id, this.bookByUserModel)
        .subscribe(data => {
          const keySearch = this.bookByUserModel.keyWord;
          this.bookByUserModel.firstItemOnPage = data.data.firstItemOnPage;
          this.bookByUserModel = data.data;
          this.bookByUserModel.keyWord = keySearch;
        });
  }

  onGetAllBook() {
    this.bookByUserModel.fromDate = '';
    this.bookByUserModel.toDate = '';
    this.date = '';
    this.onGetPaymentBookInfo(this.idCustomer);
  }

  public selectedDateBook(value: any): void {
    value.start = moment(value.start).format('DD/MM/YYYY');
    value.end = moment(value.end).format('DD/MM/YYYY');
    this.date = `${value.start} - ${value.end}`;
    this.bookByUserModel.fromDate = value.start;
    this.bookByUserModel.toDate = value.end;
    this.onGetPaymentBookInfo(this.idCustomer);
  }

  onPageChangePaymentPackage(numberPage: number) {
    this.bookByUserModel.page = numberPage;
    this.onGetPaymentBookInfo(this.idCustomer);
  }

  ngOnInit(): void {
    this.getListBookCustomer();
  }
}
