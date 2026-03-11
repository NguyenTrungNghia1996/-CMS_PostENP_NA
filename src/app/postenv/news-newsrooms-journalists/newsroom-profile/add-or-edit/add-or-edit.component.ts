import { Component, EventEmitter, Input, OnInit, Output, ViewEncapsulation } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DomSanitizer } from '@angular/platform-browser';
import { ActivatedRoute, Router } from '@angular/router';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ImageHandler, Options } from 'ngx-quill-upload';
import { ToastrService } from 'ngx-toastr';
import Quill from 'quill';
import { BreadcrumbItem } from 'src/app/shared/page-title/page-title/page-title.model';
import { environment } from 'src/environments/environment';
import { finalize } from 'rxjs/operators';
import { TidingsEditorialModel } from 'src/app/postenv/models/tidings-editorial';
import { TidingsEditorialService } from '../newsroom-profile.service';
import { FormService } from 'src/app/core/service/form.service';

Quill.register('modules/imageHandler', ImageHandler);

@Component({
    selector: 'app-add-or-edit-newsroom',
    templateUrl: './add-or-edit.component.html',
    styleUrls: ['./add-or-edit.component.scss'],
    encapsulation: ViewEncapsulation.None
})
export class AddOrEditComponentNewsroomProfile implements OnInit {

    public pageTitle: BreadcrumbItem[] = [];
    public baseUrl = environment.apiUrl.substring(0, environment.apiUrl.length - 4);
    public showImage: boolean = false;
    public isShowValidate: boolean = false;
    private isLoad: boolean = false;
    private isLoadBanner: boolean = false;
    public formData: FormGroup;
    private dataImage: any;
    private dataImageBanner: any;
    public id: any = null;
    public lstCategory: any = [];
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
                return this._apiService.onUploadFile(file).then(result => {
                    return this.baseUrl + result.data;
                });
            },
            accepts: ['png', 'jpg', 'jpeg', 'jfif']
        } as Options,
    };
    constructor(
        private toastr: ToastrService,
        private _router: Router,
        private _route: ActivatedRoute,
        private _formBuilder: FormBuilder,
        private _apiService: TidingsEditorialService,
        private _sanitizer: DomSanitizer,
        private _formService: FormService
    ) {

        this._route.params.subscribe(params => {
            if (params['id']) {
                this.id = parseInt(params['id']);
            }
        });
        this.pageTitle = [{ label: 'Quản lý tòa soạn', path: '/system/role' }, { label: this.id ? 'Cập nhật' : 'Thêm mới', path: '/', active: true }];

        this.formData = this._formBuilder.group({
            id: [this.id],
            name: [null, [Validators.required, Validators.maxLength(200), Validators.minLength(2)]],
            introduce: [null],
            generalIntroduce: [null],
            agencyRelease: [null, [Validators.maxLength(200)]],
            domain: [null, [Validators.maxLength(200), Validators.pattern(/^[A-Za-z0-9_]/)]],
            itemId: [],
            otherIntroduce: [],
            fileData: [null],
            fileDataBanner: [null],
            image: [null],
            imageBanner: [null],
            order: [0, [Validators.min(0)]]
        });
    }

    ngOnInit(): void {
        this.formData.reset();
        if (this.id > 0) {
            this.onGetDetailTidingsEditorial(this.id)
        }
        this.onGetListItemsCategory();
    }

    onAddOrTidingsEditorial() {
        this._formService.onTrimDataForm(this.formData);
        this.isShowValidate = true;
        if (this.formData.valid) {
            this._apiService.addOrEditTidingsEditorial(this.formData.value).pipe(
                finalize(() => {
                }),
            ).subscribe(
                data => {
                    if (data.success) {
                        this.toastr.success(`${this.formData.value.id ? 'Cập nhật' : 'Thêm mới'} tòa soạn thành công!`, 'Thành công', {
                            timeOut: 2000,
                        });
                        this._router.navigate(['news-newsroom-journalists/newsroom-profile']).then();
                    }
                }
            );
        }
    }

    get f() {
        return this.formData.controls;
    }

    onGetDetailTidingsEditorial(id: number) {
        this._apiService.getDeatilTidingsEditorial(id).pipe(
            finalize(() => {
            }),
        ).subscribe(
            data => {
                this.formData.patchValue(data.data);
            }
        );
    }

    onSelect(event: any, type: number) {
        if (type === 1) {
            this.formData.controls.fileData.setValue(event.addedFiles[0]);
            this.isLoad = false;
        }
    }

    onRemove(event: any, type: number) {
        this.formData.controls.fileData.reset();
        this.formData.controls.image.reset();
    };

    onClick(event: any, type: number): void {
        if (type === 1) {
            event.stopPropagation();
        }
    };

    getPreviewUrl(type: number) {
        if (type === 1) {
            if (!this.isLoad) {
                this.isLoad = true;
                if (this.formData.value.fileData)
                    this.dataImage = this._sanitizer.bypassSecurityTrustStyle('url(' + URL.createObjectURL(this.formData.value.fileData) + ')');
                else
                    this.dataImage = this._sanitizer.bypassSecurityTrustStyle(`url('${this.baseUrl + this.formData.value.image}')`);
            }
            return this.dataImage;
        }
    };

    onSelectBanner(event: any, type: number) {
        if (type === 1) {
            this.formData.controls.fileDataBanner.setValue(event.addedFiles[0]);
            this.isLoadBanner = false;
        }
    };

    onRemoveBanner(event: any, type: number) {
        this.formData.controls.fileDataBanner.reset();
        this.formData.controls.imageBanner.reset();
    };

    onClickBanner(event: any, type: number): void {
        event.stopPropagation();
    };

    getPreviewUrlBanner(type: number) {
        if (type === 1) {
            if (!this.isLoadBanner) {
                this.isLoadBanner = true;
                if (this.formData.value.fileDataBanner)
                    this.dataImageBanner = this._sanitizer.bypassSecurityTrustStyle('url(' + URL.createObjectURL(this.formData.value.fileDataBanner) + ')');
                else
                    this.dataImageBanner = this._sanitizer.bypassSecurityTrustStyle(`url('${this.baseUrl + this.formData.value.imageBanner}')`);
            }
            return this.dataImageBanner;
        }
    };

    onReset() {
        this.onGetDetailTidingsEditorial(this.id);
    };

    onGetListItemsCategory() {
        this._apiService.getListCategoryItems().subscribe(success => {
            this.lstCategory = success.data;
        })
    }
}
