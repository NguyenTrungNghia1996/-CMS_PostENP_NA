import { Component, OnInit, TemplateRef, ViewEncapsulation } from '@angular/core';
import { BreadcrumbItem } from "../../../shared/page-title/page-title/page-title.model";
import { NotificationModel } from "../../models/notification";
import { PageModel } from "../../models/models";
import { NgbModal } from "@ng-bootstrap/ng-bootstrap";
import { AbstractControl, FormBuilder, FormGroup, Validators } from "@angular/forms";
import { DomSanitizer } from "@angular/platform-browser";
import { NotificationService } from "./notification.service";
import { finalize } from "rxjs/operators";
import { ToastrService } from "ngx-toastr";
import { AdvancedTableServices } from "../../../shared/advanced-table/advanced-table-service.service";
import { environment } from "../../../../environments/environment";
import Swal from "sweetalert2";
import { FormService } from 'src/app/core/service/form.service';

@Component({
    selector: 'app-notification',
    templateUrl: './notification.component.html',
    styleUrls: ['./notification.component.scss'],
    encapsulation: ViewEncapsulation.None,
})
export class NotificationComponent implements OnInit {
    pageTitle: BreadcrumbItem[] = [];
    public modelNotification: NotificationModel = new NotificationModel();
    public listNotificationPage: PageModel = new PageModel();
    submitted = false;
    quillConfig = {
        toolbar: [
            [{ font: [] }, { size: [] }],
            ["bold", "italic", "underline", "strike"],
            [{ color: [] }, { background: [] }],
            [{ script: "super" }, { script: "sub" }],
            [{ header: [!1, 1, 2, 3, 4, 5, 6] }, "blockquote", "code-block"],
            [{ list: "ordered" }, { list: "bullet" }, { indent: "-1" }, { indent: "+1" }],
            ["direction", { align: [] }],
            ["link", "image", "video"],
            ["clean"]
        ],
    };
    public modalFormNotification: FormGroup;
    public isCheckValidate: boolean = false;
    public baseUrl = environment.apiUrl.substring(0, environment.apiUrl.length - 4);
    isLoading: boolean = false;
    public dataImage: any;
    public idSuccess: boolean = false;
    public listEditorOffice: Array<[]> = [];

    constructor(
        private modalService: NgbModal,
        private sanitizer: DomSanitizer,
        private _formBuilder: FormBuilder,
        private _notificationService: NotificationService,
        private _toastr: ToastrService,
        private _formService: FormService
    ) {
        this.modalFormNotification = this._formBuilder.group({
            title: [this.modelNotification.title, Validators.required],
            content: [this.modelNotification.content],
            link: [this.modelNotification.link],
            image: [this.modelNotification.image],
            fileName: [this.modelNotification.fileName],
            sendTo: [this.modelNotification.sendTo],
            editorialId: [this.modelNotification.editorialId],
        });
        this.pageTitle = [{ label: 'Quản lý thông báo', path: '/', active: true }];
    }

    ngOnInit(): void {
        this.getListNotification();
        this.onGetListEditorOffice();
    }

    get f() {
        return this.modalFormNotification.controls;
    }

    onPageChange(numberPage: number) {
        this.listNotificationPage.page = numberPage;
        this.getListNotification();
    }

    async openModalWithSize(content: TemplateRef<NgbModal>, size: string, id?: number): Promise<void> {
        this.submitted = false;
        this.modelNotification = new NotificationModel();
        this.modalService.open(content, { size: size });
    }

    onSelect(event: any) {
        this.modelNotification.fileData = event.addedFiles[0];
        this.isLoading = false;
    }

    onRemove(event: any) {
        this.modelNotification.fileData = undefined;
        this.modelNotification.image = '';
    }

    onClick(event: any): void {
        event.stopPropagation();
    }

    getPreviewUrl() {
        if (!this.isLoading) {
            this.isLoading = true;
            if (typeof this.modelNotification.fileData == "string")
                this.dataImage = this.sanitizer.bypassSecurityTrustStyle('url(' + this.modelNotification.fileData + ')');
            else
                this.dataImage = this.sanitizer.bypassSecurityTrustStyle('url(' + URL.createObjectURL(this.modelNotification.fileData) + ')');
        }
        return this.dataImage;
    }

    onSubmit() {
        this._formService.onTrimDataForm(this.modalFormNotification);
        this.isCheckValidate = true;
        this.submitted = true;
        if (this.modalFormNotification.invalid) {
            return;
        }
        this._notificationService.addOrEdit(this.modelNotification).pipe(
            finalize(() => {
            }),
        ).subscribe(
            data => {
                if (data.success) {
                    this._toastr.success(this.modelNotification.id ? 'Cập nhật thông báo thành công!' : 'Thêm mới thông báo thành công!', 'Thành công', {
                        timeOut: 2000
                    });
                    this.modalService.dismissAll('Thành Công !');
                    this.getListNotification();
                } else {
                    this._toastr.error(data.message, 'Lỗi', {});
                }
            }
        );
    }

    getListNotification() {
        this._notificationService.getListNotification(this.listNotificationPage).pipe(
            finalize(() => {
            }),
        ).subscribe(
            data => {
                const keyWord = this.listNotificationPage.keyWord;
                this.listNotificationPage = data.data;
                this.listNotificationPage.keyWord = keyWord;
                this.listNotificationPage.totalRecords = data.data.totalItemCount;
                this.listNotificationPage.page = data.data.pageNumber;
            }
        );
    }

    getDetailNotification(content: TemplateRef<NgbModal>, id: number) {
        if (id) {
            this.idSuccess = true;
        }
        this._notificationService.getDetailById(id).pipe(
            finalize(() => {
            }),
        ).subscribe(
            data => {
                this.isCheckValidate = false;
                this.isLoading = false;
                this.modelNotification = data[0];
                if (data.image) {
                    this.modelNotification.fileData = this.baseUrl + data.image;
                }
                this.modalService.open(content, { size: 'lg' });
            }
        );
    }

    onConfirmDeleteById(id: number) {
        Swal.fire({
            title: 'Xóa thông báo',
            text: 'Bạn có muốn xóa thông báo',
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
                this._notificationService.deleteById(id).pipe(
                    finalize(() => {
                    }),
                ).subscribe(data => {
                    this._toastr.success('Xóa thông báo thành công', 'Thành công', {
                        timeOut: 2000
                    });
                    this.getListNotification();
                })
            }
        });
    }

    onGetListEditorOffice() {
        this._notificationService.getListOfficeEditor().pipe(
            finalize(() => {
            }),
        ).subscribe(
            data => {
                this.listEditorOffice = data.data
            }
        );
    }

    errorHandler($event: any) {
        $event.target.src = '/assets/images/logo/thong-bao.png';
    }
}
