import {Component, OnInit, ViewEncapsulation} from '@angular/core';
import {AbstractControl, FormBuilder, FormGroup, Validators} from '@angular/forms';
import {DomSanitizer} from '@angular/platform-browser';
import {Router} from '@angular/router';
import {NgbModal} from '@ng-bootstrap/ng-bootstrap';
import {TranslateService} from '@ngx-translate/core';
import {ToastrService} from 'ngx-toastr';
import {finalize} from 'rxjs/operators';
import {AdvancedTableServices} from 'src/app/shared/advanced-table/advanced-table-service.service';
import {BreadcrumbItem} from 'src/app/shared/page-title/page-title/page-title.model';
import {environment} from 'src/environments/environment';
import Swal from 'sweetalert2';
import {TimePackageService} from '../../categories/time-package/time-package.service';
import {GenerateKeyModel, PackageModel, PageModel} from '../../models/models';
import {ManagerPackageService} from '../manager-package.service';
import moment from 'moment';
import {DaterangepickerConfig} from "ng2-daterangepicker";

@Component({
    selector: 'app-manager-package',
    templateUrl: './manager-package.component.html',
    styleUrls: ['./manager-package.component.scss'],
    encapsulation: ViewEncapsulation.None,
})
export class ManagerPackageComponent implements OnInit {
    pageTitle: BreadcrumbItem[] = [];
    public pagingModel: PageModel = new PageModel();
    public modalFormPackage: FormGroup;
    public modalFormGenerateKey: FormGroup;
    public modelPackage: PackageModel = new PackageModel();
    public revenuePackage: PageModel = new PageModel();
    public isUpdate = false;
    public isCheckValidate = false;
    public submitted = false;
    public isLoading: boolean = false;
    public listPayments = [];
    public listDuration: any = [];
    public baseUrl = environment.apiUrl.substring(0, environment.apiUrl.length - 4);
    private userCurrent: any;
    public listEditorOffice: Array<[]> = [];
    public multiple: boolean = false;
    public dataImage: any;
    public roleUser: boolean = false;
    public totalMoney: any;
    public idPackage: any;
    public idPackageGenerate: any;
    public idPackageKey: any;
    public modelGenerateKey: GenerateKeyModel = new GenerateKeyModel();
    public listPackageKey: PageModel = new PageModel();
    public date: string = '';
    private yearCurrent = new Date();
    public dateKey: string = '';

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
    };

    constructor(
        private _packageService: ManagerPackageService,
        private _formBuilder: FormBuilder,
        private _modalService: NgbModal,
        private toastr: ToastrService,
        private sanitizer: DomSanitizer,
        private _timePackageService: TimePackageService,
        private _router: Router,
        private daterangepickerOptions: DaterangepickerConfig,
    ) {
        this.modalFormPackage = this._formBuilder.group({
            id: [null],
            name: [null, [Validators.required]],
            price: [null, [Validators.required, Validators.min(1)]],
            description: [null],
            type: [null],
            duration: [null, [Validators.required]],
            image: [null],
            content: [null],
            promotionPrice: [null,],
            isTrial: [null],
            editorialIds: [null],
        });
        this.modalFormGenerateKey = this._formBuilder.group({
            amount: [1, [Validators.required, Validators.min(1), Validators.pattern("^[0-9]*$"), Validators.max(1000)]],
            timePackage: [null, [Validators.required]],
            type: [false, [Validators.required]],
        })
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
        const user = JSON.parse(localStorage.getItem('currentUser')!);
        this.roleUser = user.isAdmin;
        this.pageTitle = [{label: 'Quản lý gói', path: '/', active: true}];
    }

    paginate(numberPage: number,): void {
        this.pagingModel.page = numberPage;
        this.getListPackage();
    }

    pagingListKey(numberPage: number,): void {
        this.listPackageKey.pageNumber = numberPage;
        this.onGetPackageKey();
    }

    getListPackage(): void {
        this._packageService.getListPackage(this.pagingModel).pipe(
            finalize(() => {
            }),
        ).subscribe(data => {
            const editorialIds = this.pagingModel.editorialOfficeId;
            this.pagingModel.result = data.data.result;
            this.pagingModel.firstItemOnPage = data.data.firstItemOnPage;
            this.pagingModel.totalRecords = data.data.totalItemCount;
            this.pagingModel.editorialOfficeId = editorialIds;
            if (this.pagingModel.result) {
                this.pagingModel.result.forEach((x: any) => {
                    if (x.editorials.length > 1) {
                        x.editorials = 'Cơ quan báo chí'
                    }
                })
            }
        });
    }

    getListByType(type: number) {
        this.pagingModel.type = type
        this.getListPackage();
    }

    openModal(content: any, id?: number) {
        this.submitted = false;
        this.onGetListPayment();
        return this._modalService.open(content, {ariaLabelledBy: 'modal-basic-title', animation: false, size: 'lg'});
    }

    getFormPackage(content: any) {
        this.isCheckValidate = false;
        this.isUpdate = false;
        this.modelPackage = new PackageModel();
        this.modalFormPackage.reset();
        this.openModal(content);
    }

    get f() {
        return this.modalFormPackage.controls;
    }

    get fKey() {
        return this.modalFormGenerateKey.controls;
    }

    onPageChange(numberPage: number) {
        this.pagingModel.page = numberPage;
        this.getListPackage();
    }

    onConfirmDeleteById(id: number) {
        Swal.fire({
            title: 'Xóa gói',
            text: 'Bạn có muốn xóa gói',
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
                this._packageService.deleteById(id).pipe(
                    finalize(() => {
                    }),
                ).subscribe(data => {
                    this.toastr.success('Xóa gói thành công!', 'Thành công', {
                        timeOut: 2000,
                    })
                    this.getListPackage();
                })
            }
        });
    }

    onChangeTrial(id: number, event: any) {
        if (event.target.checked) {
            this._packageService.setTrialPackage(id, true).pipe(
                finalize(() => {
                }),
            ).subscribe();
        } else {
            this._packageService.setTrialPackage(id, false).pipe(
                finalize(() => {
                }),
            ).subscribe();
        }
    }

    onGetListPayment() {
        this._packageService.getListItemPayment().pipe(
            finalize(() => {
            }),
        ).subscribe(
            data => {
                this.listPayments = data.data;
            }
        );
    }

    onGetListEditorOffice() {
        this._packageService.getListOfficeEditor().pipe(
            finalize(() => {
            }),
        ).subscribe(
            data => {
                this.listEditorOffice = data.data
            }
        );
    }

    onSelect(event: any) {
        this.modelPackage.fileData = event.addedFiles[0];
        this.isLoading = false;
    }

    onRemove(event: any) {
        this.modelPackage.fileData = undefined;
        this.modelPackage.image = '';
        this.modalFormPackage.controls['image'].setValue(null);
    }

    onClick(event: any): void {
        event.stopPropagation();
    }

    getPreviewUrl() {
        if (this.isLoading == false) {
            this.isLoading = true;
            if (typeof this.modelPackage.fileData == "string")
                this.dataImage = this.sanitizer.bypassSecurityTrustStyle('url(' + this.modelPackage.fileData + ')');
            else
                this.dataImage = this.sanitizer.bypassSecurityTrustStyle('url(' + URL.createObjectURL(this.modelPackage.fileData) + ')');
        }
        return this.dataImage;
    }

    onGetListItem() {
        this._timePackageService.onGetListItem()
            .subscribe(result => {
                this.listDuration = result.data;
            });
    }

    onGenerateKey() {
        this.submitted = true;
        this.modelGenerateKey = this.modalFormGenerateKey.value as GenerateKeyModel;
        if (this.modalFormGenerateKey.valid) {
            this._packageService.onGenerateKey(this.idPackageGenerate, this.modelGenerateKey).pipe(
                finalize(() => {
                }),
            ).subscribe(data => {
                this.toastr.success('Tạo key thành công!', 'Thành công', {
                    timeOut: 2000,
                });
                this.getListPackage();
                this.onGetListEditorOffice();
                // this.onGetAllListKey();
                this._modalService.dismissAll('Thành công !');
                const lst = data.data;
            });
        }
    }

    onGetPackageKey() {
        this._packageService.onGetPackageKey(this.idPackageKey, this.listPackageKey).pipe(
            finalize(() => {
            }),
        ).subscribe(data => {
            const keyword = this.listPackageKey.keyWord;
            this.listPackageKey.result = data.data.result;
            this.listPackageKey.keyWord = keyword;
            this.listPackageKey.firstItemOnPage = data.data.firstItemOnPage;
            this.listPackageKey.totalItemCount = data.data.totalItemCount;
        });
    }

    onRedirectAddOrEditPackage(id: any) {
        if (!id) {
            this._router.navigate(['package/list/add']).then();
        } else {
            this._router.navigate(['package/list/update', id]).then();
        }
    }

    onAcceptPackage(item: any) {
        Swal.fire({
            title: 'Duyệt gói',
            text: 'Bạn có muốn duyệt gói',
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
                this._packageService.onAcceptPackage(item, true).pipe().subscribe(data => {
                    this.toastr.success('Duyệt gói thành công!', 'Thành công', {
                        timeOut: 2000
                    })
                    this.getListPackage();
                })
            }
        });
    }

    onRefusePackage(item: any) {
        Swal.fire({
            title: 'Từ chối gói',
            text: 'Bạn có muốn từ chối gói',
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
                this._packageService.onRefusePackage(item, false).pipe().subscribe(data => {
                    this.toastr.success('Từ chối gói thành công', 'Thành công', {
                        timeOut: 2000
                    });
                    this.getListPackage();
                });
            }

        });
    }

    onActivePackage(item: any) {
        Swal.fire({
            title: 'Xuất bản gói',
            text: 'Bạn có muốn xuất bản gói',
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
                this._packageService.onActivePackage(item, true).pipe().subscribe(data => {
                    this.toastr.success('Xuất bản gói thành công', 'Thành công', {
                        timeOut: 2000
                    });
                    this.getListPackage();
                });
            }

        });
    }


    onStopActivePackage(item: any) {
        Swal.fire({
            title: 'Ngừng xuất bản',
            text: 'Bạn có muốn ngừng xuất bản',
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
                this._packageService.onStopActive(item, false).pipe().subscribe(data => {
                    this.toastr.success('Ngừng xuất bản gói thành công', 'Thành công', {
                        timeOut: 2000
                    });
                    this.getListPackage();
                });
            }

        });
    }

    onSendPackage(item: any) {
        Swal.fire({
            title: 'Gửi gói',
            text: 'Bạn có muốn gửi gói lên admin',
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
                this._packageService.sendPackage(item).pipe().subscribe(data => {
                    this.toastr.success('Gửi gói thành công!', 'Thành công', {
                        timeOut: 2000
                    });
                    this.getListPackage();
                });
            }

        });
    }

    openModalGenerateKey(modal: any, id: number) {
        this.modalFormGenerateKey.reset();
        this.modalFormGenerateKey.controls.type.setValue(false);
        this.submitted = false;
        this.idPackageGenerate = id;
        this.onGetListItem();
        this._modalService.open(modal, {ariaLabelledBy: 'modal-basic-title', size: 'md'});
        // this.getRevenuePackage(this.idPackage)
    }

    openModalPackageKey(modal: any, id: number) {
        this.idPackageKey = id;
        this.onGetPackageKey();
        this._modalService.open(modal, {ariaLabelledBy: 'modal-basic-title', size: 'lg'});
    }

    openRevenuePackage(modal: any, id: number) {
        this.idPackage = id;
        this._modalService.open(modal, {ariaLabelledBy: 'modal-basic-title', size: 'lg'});
        this.getRevenuePackage(this.idPackage)
    }

    onExport(id: number) {
        this._packageService.onExport(id).subscribe(result => {
            window.open(this.baseUrl + result.path);
            this.toastr.success('Export file thành công!', 'Thành công', {
                timeOut: 2000
            })
        });
    }

    getRevenuePackage(id: number) {
        this._packageService.getDetailRevenue(id, this.revenuePackage)
            .subscribe(data => {
                this.totalMoney = data.totalMoney;
                this.revenuePackage.result = data.data.result;
                this.revenuePackage.firstItemOnPage = data.data.firstItemOnPage;
                this.revenuePackage.totalRecords = data.data.totalItemCount;
            });
    }

    public selectedDate(value: any): void {
        value.start = moment(value.start).format('DD/MM/YYYY');
        value.end = moment(value.end).format('DD/MM/YYYY');
        this.date = `${value.start} - ${value.end}`;
        this.revenuePackage.fromDate = value.start;
        this.revenuePackage.toDate = value.end;
        this.getRevenuePackage(this.idPackage);
    }

    onGetAll() {
        this.revenuePackage.fromDate = '';
        this.revenuePackage.toDate = '';
        this.date = '';
        this.getRevenuePackage(this.idPackage);
    }

    onPageChangeRevenue(numberPage: number) {
        this.revenuePackage.page = numberPage;
        this.getRevenuePackage(this.idPackage);
    }

    public selectedDateListKey(value: any): void {
        value.start = moment(value.start).format('DD/MM/YYYY');
        value.end = moment(value.end).format('DD/MM/YYYY');
        this.dateKey = `${value.start} - ${value.end}`;
        this.listPackageKey.fromDate = value.start;
        this.listPackageKey.toDate = value.end;
        this.onGetPackageKey();
    }

    onGetAllListKey() {
        this.listPackageKey.fromDate = '';
        this.listPackageKey.toDate = '';
        this.dateKey = '';
        this.onGetPackageKey();
    }

    errorHandler($event: any) {
        $event.target.src = '/assets/images/logo/image-box.png';
    }

    onSetShow(id: number) {
        this._packageService.onShow(id)
            .subscribe(data => {
                this.getListPackage();
            });
    }

    ngOnInit(): void {
        this.userCurrent = JSON.parse(localStorage.getItem('currentUser') || '{}');
        if (this.userCurrent.editorialOfficeId === 1) {
            this.multiple = true
        }
        this.getListPackage();
        this.onGetListEditorOffice();
    }
}
