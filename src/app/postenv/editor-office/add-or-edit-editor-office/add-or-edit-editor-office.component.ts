import { Component, EventEmitter, Input, OnInit, Output, ViewEncapsulation } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { environment } from 'src/environments/environment';
import { EiditorOfficeModel } from '../../models/editor-office.model';
import { EditorOfficeService } from '../editor-office.service';
import { finalize, retry } from 'rxjs/operators';
import { DomSanitizer } from '@angular/platform-browser';
import { ImageHandler, Options } from 'ngx-quill-upload';
import Quill from 'quill';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { BreadcrumbItem } from 'src/app/shared/page-title/page-title/page-title.model';
import { FormService } from 'src/app/core/service/form.service';

Quill.register('modules/imageHandler', ImageHandler);

@Component({
    selector: 'app-add-or-edit-editor-office',
    templateUrl: './add-or-edit-editor-office.component.html',
    styleUrls: ['./add-or-edit-editor-office.component.scss'],
    encapsulation: ViewEncapsulation.None,
})
export class AddOrEditEditorOfficeComponent implements OnInit {
    public pageTitle: BreadcrumbItem[] = [];
    // Id truyền khi được gọi từ màn sửa của tòa soạn
    @Input() idEditorOffice: number = -1;
    @Output() onGetlist = new EventEmitter<string>();
    @Input() isProfile: boolean = false;
    public modelEditorOffice: EiditorOfficeModel = new EiditorOfficeModel();
    public baseUrl = environment.apiUrl.substring(0, environment.apiUrl.length - 4);
    public showImage: boolean = false;
    public isShowValidate: boolean = false;
    public fileData?: any;
    private isLoad: boolean = false;
    private isLoadEn: boolean = false;
    private isLoadBanner: boolean = false;
    public formData: FormGroup;
    private dataImage: any;
    private dataImageBanner: any;
    private dataImageBannerEn: any;
    private isLoadBannerEn: boolean = false;
    public tabActive: number = 1;
    private currentUser: any;
    // Id truyền từ parameter
    private idEditorOfficeMana: number = -1;
    public isUpdate = false;
    public quillConfig = {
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
        imageHandler: {
            upload: (file: File) => {
                return this._editorOfficeService.onUploadFile(file).then(result => {
                    return this.baseUrl + result.data;
                });
            },
            accepts: ['png', 'jpg', 'jpeg', 'jfif']
        } as Options,
    };

    constructor(
        private _toastrService: ToastrService,
        private _router: Router,
        private _route: ActivatedRoute,
        private _formBuilder: FormBuilder,
        private _editorOfficeService: EditorOfficeService,
        private _sanitizer: DomSanitizer,
        private _modalService: NgbModal,
        private _formService: FormService
    ) {
        this.formData = this._formBuilder.group({
            name: [this.modelEditorOffice.name, [Validators.required, Validators.maxLength(200), Validators.minLength(2)]],
            introduce: [null],
            address: [this.modelEditorOffice.address, [Validators.required, Validators.maxLength(400), Validators.minLength(2)]],
            phone: [this.modelEditorOffice.phone, [Validators.required, Validators.minLength(10), Validators.maxLength(200)]],
            email: [this.modelEditorOffice.email, [Validators.pattern("^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$"), Validators.maxLength(200)]],
            ownerAgency: [this.modelEditorOffice.ownerAgency, [Validators.maxLength(300)]],
            domain: [this.modelEditorOffice.domain, [Validators.maxLength(300), Validators.pattern(/^[A-Za-z0-9_]/)]],
            nameEn: [this.modelEditorOffice.nameEn, [Validators.required, Validators.maxLength(200), Validators.minLength(2)]],
            introduceEn: [null],
            addressEn: [this.modelEditorOffice.addressEn, [Validators.required, Validators.maxLength(400), Validators.minLength(2)]],
            domainEn: [this.modelEditorOffice.domainEn, [Validators.maxLength(300), Validators.pattern(/^[A-Za-z0-9_]/)]],
            ownerAgencyEn: [this.modelEditorOffice.ownerAgencyEn, [Validators.maxLength(300)]],
            emailEn: [this.modelEditorOffice.emailEn, [Validators.pattern("^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$"), Validators.maxLength(200)]],
            phoneEn: [this.modelEditorOffice.phoneEn, [Validators.required, Validators.minLength(10), Validators.maxLength(200)]],
            pathVideo1: [this.modelEditorOffice.pathVideo1],
            pathVideo2: [this.modelEditorOffice.pathVideo2],
            pathVideo3: [this.modelEditorOffice.pathVideo3],
            pathVideoEn1: [this.modelEditorOffice.pathVideoEn1],
            pathVideoEn2: [this.modelEditorOffice.pathVideoEn2],
            pathVideoEn3: [this.modelEditorOffice.pathVideoEn3],
            percentReceived: [null],
            percentReceivedOther: [null],
        });

        this._route.params.subscribe(params => {
            this.idEditorOfficeMana = params['id'];
        });

        this.currentUser = JSON.parse(localStorage.getItem("currentUser") ?? "[]");
        this.pageTitle = [{
            label: 'Quản lý tòa soạn',
            path: '/system/role'
        }, { label: this.isUpdate ? 'Cập nhật' : 'Thêm mới', path: '/', active: true }];
    }

    onAddOrEditEditorOffice() {
        this._formService.onTrimDataForm(this.formData);
        this.isShowValidate = true;
        if (this.f_value.image) {
            this.f_value.image = this.f_value.image.replace(/^.*[\\\/]/, '');
        }
        if (this.f_value.imageBanner) {
            this.f_value.imageBanner = this.f_value.imageBanner.replace(/^.*[\\\/]/, '');
        }
        if (this.f_value.imageEn) {
            this.f_value.imageEn = this.f_value.imageEn.replace(/^.*[\\\/]/, '');
        }
        if (this.f_value.imageBannerEn) {
            this.f_value.imageBannerEn = this.f_value.imageBannerEn.replace(/^.*[\\\/]/, '');
        }

        this.modelEditorOffice.percentReceived = this.f_value.percentReceived;
        this.modelEditorOffice.percentReceivedOther = this.f_value.percentReceivedOther;

        // Tiếng việt
        this.modelEditorOffice.name = this.f_value.name;
        this.modelEditorOffice.introduce = this.f_value.introduce;
        this.modelEditorOffice.address = this.f_value.address;
        this.modelEditorOffice.email = this.f_value.email;
        this.modelEditorOffice.phone = this.f_value.phone;
        this.modelEditorOffice.domain = this.f_value.domain;
        this.modelEditorOffice.ownerAgency = this.f_value.ownerAgency;
        this.modelEditorOffice.pathVideo1 = this.f_value.pathVideo1;
        this.modelEditorOffice.pathVideo2 = this.f_value.pathVideo2;
        this.modelEditorOffice.pathVideo3 = this.f_value.pathVideo3;

        // Tiếng anh
        this.modelEditorOffice.nameEn = this.f_value.nameEn;
        this.modelEditorOffice.introduceEn = this.f_value.introduceEn;
        this.modelEditorOffice.addressEn = this.f_value.addressEn;
        this.modelEditorOffice.emailEn = this.f_value.emailEn;
        this.modelEditorOffice.phoneEn = this.f_value.phoneEn;
        this.modelEditorOffice.domainEn = this.f_value.domainEn;
        this.modelEditorOffice.ownerAgencyEn = this.f_value.ownerAgencyEn;
        this.modelEditorOffice.pathVideoEn1 = this.f_value.pathVideoEn1;
        this.modelEditorOffice.pathVideoEn2 = this.f_value.pathVideoEn2;
        this.modelEditorOffice.pathVideoEn3 = this.f_value.pathVideoEn3;

        if (!this.modelEditorOffice.nameEn || !this.modelEditorOffice.addressEn || !this.modelEditorOffice.phoneEn
            || !this.modelEditorOffice.name || !this.modelEditorOffice.address || !this.modelEditorOffice.phone) {
            this._toastrService.error('Tên tòa soạn, địa chỉ, số điện thoại ở cả 2 ngôn ngữ tiếng anh và tiếng việt bắt buộc phải nhập!', 'Lỗi', {
                timeOut: 2000
            })
        }
        if (this.formData.valid) {
            if (!this.isUpdate) {
                this._editorOfficeService.addOrEditEditorOffice(this.modelEditorOffice)
                    .subscribe(res => {
                        if (res.success) {
                            this._toastrService.success('Thêm mới tòa soạn thành công!', 'Thành công', {
                                timeOut: 2000,
                            });
                            this._modalService.dismissAll('Thành công');
                            if (this.isProfile) {
                                window.location.reload();
                            } else {
                                this._router.navigate(['editor-office']).then();
                                this.onGetlist.next();
                            }
                        }
                    });
            } else {
                if (this.idEditorOfficeMana) {
                    this.modelEditorOffice.id = this.idEditorOfficeMana;
                } else {
                    this.modelEditorOffice.id = this.idEditorOffice;
                }
                this._editorOfficeService.addOrEditEditorOffice(this.modelEditorOffice)
                    .subscribe(res => {
                        if (res.success) {
                            this._toastrService.success('Cập nhật tòa soạn thành công!', 'Thành công', {
                                timeOut: 2000,
                            });
                            this._modalService.dismissAll('Thành công');
                            if (this.isProfile) {
                                window.location.reload();
                            } else {
                                this._router.navigate(['editor-office']).then();
                                this.onGetlist.next();
                            }
                        }
                    });
            }
        }
    }

    get f() {
        return this.formData.controls;
    }

    get f_value() {
        return this.formData.value;
    }

    onGetDetailEditorOffice(id: number) {
        this._editorOfficeService.getDeatilEditorOffice(id)
            .subscribe(res => {
                this.formData.patchValue(res.data);
                this.modelEditorOffice = res.data;
                
                if (res.data.image) {
                    this.modelEditorOffice.fileData = this.baseUrl + res.data.image;
                }
                if (res.data.imageEn) {
                    this.modelEditorOffice.fileDataEn = this.baseUrl + res.data.imageEn;
                }
                if (res.data.imageBannerEn) {
                    this.modelEditorOffice.fileDataBannerEn = this.baseUrl + res.data.imageBannerEn;
                }
                if (res.data.imageBanner) {
                    this.modelEditorOffice.fileDataBanner = this.baseUrl + res.data.imageBanner;
                }
            });
    }

    onBack() {
        this._router.navigate(['editor-office']).then();
    }

    onSelect(event: any, type: number) {
        if (type === 1) {
            this.modelEditorOffice.fileData = event.addedFiles[0];
            this.isLoad = false;
        }
        if (type === 2) {
            this.modelEditorOffice.fileDataEn = event.addedFiles[0];
            this.isLoadEn = false;
        }
    }

    onRemove(event: any, type: number) {
        if (type === 1) {
            this.modelEditorOffice.fileData = undefined;
            this.modelEditorOffice.image = '';
        } else {
            this.modelEditorOffice.fileDataEn = undefined;
            this.modelEditorOffice.imageEn = '';
        }
    };

    onClick(event: any, type: number): void {
        if (type === 1) {
            event.stopPropagation();
        } else {
            event.stopPropagation();
        }
    };

    getPreviewUrl(type: number) {
        if (type === 1) {
            if (!this.isLoad) {
                this.isLoad = true;
                if (typeof this.modelEditorOffice.fileData == "string")
                    this.dataImage = this._sanitizer.bypassSecurityTrustStyle(`url('${this.modelEditorOffice.fileData}')`);
                else
                    this.dataImage = this._sanitizer.bypassSecurityTrustStyle('url(' + URL.createObjectURL(this.modelEditorOffice.fileData) + ')');
            }
            return this.dataImage;
        }
        if (type === 2) {
            if (!this.isLoadEn) {
                this.isLoadEn = true;
                if (typeof this.modelEditorOffice.fileDataEn == "string")
                    this.dataImage = this._sanitizer.bypassSecurityTrustStyle(`url('${this.modelEditorOffice.fileDataEn}')`);
                else
                    this.dataImage = this._sanitizer.bypassSecurityTrustStyle('url(' + URL.createObjectURL(this.modelEditorOffice.fileDataEn) + ')');
            }
            return this.dataImage;
        }

    };

    onSelectBanner(event: any, type: number) {
        if (type === 1) {
            this.modelEditorOffice.fileDataBanner = event.addedFiles[0];
            this.isLoadBanner = false;
        }
        if (type === 2) {
            this.modelEditorOffice.fileDataBannerEn = event.addedFiles[0];
            this.isLoadBanner = false;
        }
    };

    onRemoveBanner(event: any, type: number) {
        if (type === 1) {
            this.modelEditorOffice.fileDataBanner = undefined;
            this.modelEditorOffice.imageBanner = '';
        }
        if (type === 2) {
            this.modelEditorOffice.fileDataBannerEn = undefined;
            this.modelEditorOffice.imageBannerEn = '';
        }
    };

    onClickBanner(event: any, type: number): void {
        event.stopPropagation();
    };

    getPreviewUrlBanner(type: number) {
        if (type === 1) {
            if (!this.isLoadBanner) {
                this.isLoadBanner = true;
                if (typeof this.modelEditorOffice.fileDataBanner == "string")
                    this.dataImageBanner = this._sanitizer.bypassSecurityTrustStyle(`url('${this.modelEditorOffice.fileDataBanner}')`);
                else
                    this.dataImageBanner = this._sanitizer.bypassSecurityTrustStyle('url(' + URL.createObjectURL(this.modelEditorOffice.fileDataBanner) + ')');
            }
            return this.dataImageBanner;
        }
        if (type === 2) {
            if (!this.isLoadBannerEn) {
                this.isLoadBannerEn = true;
                if (typeof this.modelEditorOffice.fileDataBannerEn == "string")
                    this.dataImageBannerEn = this._sanitizer.bypassSecurityTrustStyle(`url('${this.modelEditorOffice.fileDataBannerEn}')`);
                else
                    this.dataImageBannerEn = this._sanitizer.bypassSecurityTrustStyle('url(' + URL.createObjectURL(this.modelEditorOffice.fileDataBannerEn) + ')');
            }
            return this.dataImageBannerEn;
        }
    };

    onReset() {
        this.onGetDetailEditorOffice(this.idEditorOffice);
    };

    ngOnInit(): void {
        if (this.isProfile) {
            this.idEditorOffice = this.currentUser.editorialOfficeId
            this.isUpdate = true;
            this.onGetDetailEditorOffice(this.idEditorOffice)
        }
        if (this.idEditorOfficeMana) {
            this.onGetDetailEditorOffice(this.idEditorOfficeMana)
            this.isUpdate = true;
        } else {
            this.formData.reset();
            this.modelEditorOffice = new EiditorOfficeModel();
        }
    }
}
