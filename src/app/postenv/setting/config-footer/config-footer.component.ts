import {Component, OnInit, TemplateRef, ViewEncapsulation} from '@angular/core';
import {BreadcrumbItem} from "../../../shared/page-title/page-title/page-title.model";
import {NotificationModel} from "../../models/notification";
import {ConfigFooterModel} from "../../models/config";
import {NgbModal} from "@ng-bootstrap/ng-bootstrap";
import {DomSanitizer} from "@angular/platform-browser";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {NotificationService} from "../notification/notification.service";
import {ToastrService} from "ngx-toastr";
import {FormService} from "../../../core/service/form.service";
import {finalize} from "rxjs/operators";
import {ConfigFooterService} from "./config-footer.service";
import {PageModel} from "../../models/models";
import Swal from "sweetalert2";

@Component({
    selector: 'app-config-footer',
    templateUrl: './config-footer.component.html',
    styleUrls: ['./config-footer.component.scss'],
    encapsulation: ViewEncapsulation.None,
})
export class ConfigFooterComponent implements OnInit {
    pageTitle: BreadcrumbItem[] = [];
    modalConfigFooter: FormGroup;
    submitted = false;
    idSuccess: boolean = false;
    listConfigFooter: PageModel = new PageModel();
    id: any;

    constructor(
        private modalService: NgbModal,
        private sanitizer: DomSanitizer,
        private _formBuilder: FormBuilder,
        private _toastr: ToastrService,
        private _formService: FormService,
        private _configFooter: ConfigFooterService
    ) {
        this.modalConfigFooter = this._formBuilder.group({
            id: [this.id],
            type: [null, Validators.required],
            name: [null, Validators.required],
            link: [null],
            order: [null],
        });
    }

    ngOnInit(): void {
        this.getListConfigFooter();
    }

    get f() {
        return this.modalConfigFooter.controls;
    }

    async openModalWithSize(content: TemplateRef<NgbModal>, size: string, id?: number): Promise<void> {
        this.submitted = false;
        this.idSuccess = false;
        this.modalConfigFooter.reset();
        this.modalConfigFooter.controls['type'].setValue(1);
        this.modalService.open(content, {size: size});
    }

    onSubmit() {
        this._formService.onTrimDataForm(this.modalConfigFooter);
        this.submitted = true;
        if (this.modalConfigFooter.valid) {
            this._configFooter.addOrEdit(this.modalConfigFooter.value).subscribe(
                data => {
                    if (data.success) {
                        this._toastr.success(this.idSuccess ? 'Cập nhật cấu hình thành công!' : 'Thêm mới cấu hình thành công!', 'Thành công', {
                            timeOut: 2000
                        });
                        this.getListConfigFooter();
                        this.modalService.dismissAll('Thành Công !');
                    } else {
                        this._toastr.error(data.message, 'Lỗi', {});
                    }
                }
            );
        }
    }

    getListConfigFooter() {
        this._configFooter.getListConfigFooter(this.listConfigFooter).pipe(
            finalize(() => {
            }),
        ).subscribe(
            data => {
                const keyWord = this.listConfigFooter.keyWord;
                this.listConfigFooter = data.data;
                this.listConfigFooter.keyWord = keyWord;
                this.listConfigFooter.totalRecords = data.data.totalItemCount;
                this.listConfigFooter.page = data.data.pageNumber;
            }
        );
    }

    onPageChange(numberPage: number) {
        this.listConfigFooter.page = numberPage;
        this.getListConfigFooter();
    }

    getDetailNotification(content: TemplateRef<NgbModal>, id: number) {
        if (id) {
            this.idSuccess = true;
        }
        this._configFooter.getDetailById(id).pipe(
            finalize(() => {
            }),
        ).subscribe(
            data => {
                this.modalConfigFooter.patchValue(data.data);
                this.modalService.open(content, {size: 'md'});
            }
        );
    }

    onConfirmDeleteById(id: number) {
        Swal.fire({
            title: 'Xóa cấu hình',
            text: 'Bạn có muốn xóa cấu hình này?',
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
                this._configFooter.deleteById(id).pipe(
                    finalize(() => {
                    }),
                ).subscribe(data => {
                    this._toastr.success('Xóa cấu hình thành công', 'Thành công', {
                        timeOut: 2000
                    });
                    this.getListConfigFooter();
                })
            }
        });
    }
}
