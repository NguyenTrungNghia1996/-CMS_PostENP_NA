import {Component, OnInit, ViewEncapsulation} from '@angular/core';
import {BreadcrumbItem} from "../../../../shared/page-title/page-title/page-title.model";
import {ActivatedRoute, Router} from "@angular/router";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {ToastrService} from "ngx-toastr";
import {AuthenticationService} from "../../../../core/service/auth.service";
import {FormService} from "../../../../core/service/form.service";
import {removeSpaces} from "../../../manager-copyright-book/manager-book/add-or-edit-book/add-or-edit-book.component";
import {environment} from "../../../../../environments/environment";
import {CroppedEvent} from "ngx-photo-editor";
import {finalize} from "rxjs/operators";
import {ProductService} from "../product.service";

@Component({
    selector: 'app-add-or-edit-product',
    templateUrl: './add-or-edit-product.component.html',
    styleUrls: ['./add-or-edit-product.component.scss'],
    encapsulation: ViewEncapsulation.None
})
export class AddOrEditProductComponent implements OnInit {
    pageTitle: BreadcrumbItem[] = [];
    bookId: any;
    imageChangedEvent: any;
    formData: FormGroup;
    submitted: boolean = false;
    baseUrl = environment.apiUrl.replace("/api", "");
    isLoading: boolean = false;
    images: string[] = [];
    listCategory: Array<[]> = [];
    listBrand: Array<[]> = [];

    constructor(
        private _router: Router,
        private _route: ActivatedRoute,
        private _formBuilder: FormBuilder,
        private _toastr: ToastrService,
        private _authService: AuthenticationService,
        private _formService: FormService,
        private _productService: ProductService
    ) {
        this._route.params.subscribe((params) => {
            this.bookId = params["id"];
        });
        this.pageTitle = [
            {label: 'Quản lý sách', path: '/copyright-book/manager-book'},
            {label: this.bookId ? 'Cập nhật' : 'Thêm mới', path: '/', active: true}
        ];
        this.formData = this._formBuilder.group(
            {
                id: [null],
                name: [null, [Validators.required, removeSpaces]],
                description: [null],
                price: [null, [Validators.required, Validators.min(1)]],
                promotionPrice: [null],
                amount: [1, [Validators.required]],
                productCode: [null, [Validators.required, removeSpaces]],
                isHot: [null],
                order: [null, [Validators.pattern(/^-?(0|[1-9]\d*)?$/), Validators.min(0)]],
                fileData: [null],
                image: [null],
                madeIn: [null, []],
                brandIds: [null, []],
                categoryIds: [null, []],
                fileDatas: [null],
                paths: [null],
            }
        )
    }

    errorHandler($event: any) {
        $event.target.src = '/assets/images/logo/default-image.png';
    }

    get f() {
        return this.formData.controls;
    }

    onSelect(event: any) {
        this.imageChangedEvent = event;
        this.isLoading = false;
    }

    imageCropped(event: CroppedEvent) {
        const file = event.file;
        if (file) {
            if (file.size > 5242880) {
                this._toastr.error('Ảnh tải lên không được vượt quá 5mb!', 'Lỗi', {
                    timeOut: 2000
                });
                return;
            }

            this.f.fileData.setValue(event);
        }
    }

    onAddOrEdit() {
        this._formService.onTrimDataForm(this.formData);
        this.submitted = true;

        if (this.formData.value.promotionPrice && this.formData.value.promotionPrice >= this.formData.value.price) {
            this._toastr.error('Giá khuyến mãi phải nhỏ hơn giá gốc', 'Lỗi', {timeOut: 2000});
            return;
        }

        if (!this.formData.value.fileData && !this.formData.value.image) {
            this._toastr.error('Ảnh sách không được để trống!', 'Lỗi', {timeOut: 2000});
            return;
        }

        if (this.formData.invalid)
            return;

        this._productService.addOrEdit(this.formData.value)
            .pipe(
                finalize(() => {
                    this.submitted = false;
                }),
            ).subscribe(data => {
                this._toastr.success(`${this.formData.value.id ? 'Cập nhật' : 'Thêm mới'} sách thành công!`, 'Thành công', {
                    timeOut: 2000
                });
                this._router.navigate(['manager-product/product']).then();
            }
        );
    }

    onFileChange(event: any) {
        let data = [...event.target.files, ...this.formData.value.fileDatas ?? []];
        this.formData.controls.fileDatas.setValue(data);
        let filesAmount = event.target.files.length;
        for (let i = 0; i < filesAmount; i++) {
            let reader = new FileReader();

            reader.onload = (event: any) => {
                this.images.push(event.target.result);
            }

            reader.readAsDataURL(event.target.files[i]);
        }
    }

    onRemoveImg(index: any, type: number) {
        if (type == 2) {
            this.images.splice(index, 1);
            let data = Object.assign([], this.formData.value.fileDatas);
            data.splice(index, 1)
            this.formData.controls.fileDatas.setValue(data);
        } else if (type == 1) {
            let data = Object.assign([], this.formData.value.paths);
            data.splice(index, 1);
            this.formData.controls.paths.setValue(data);
        }
    }

    onGetDetailPublisher(id: number) {
        this._productService
            .getDetailById(id)
            .pipe(finalize(() => {
            }))
            .subscribe((data) => {
                this.formData.patchValue(data.data);
            });
    }

    listItemCategory() {
        this._productService.getListCategory()
            .pipe(finalize(() => {
            }))
            .subscribe(
                data => {
                    this.listCategory = data
                }
            )
    }

    listItemBrand() {
        this._productService.getListBrand()
            .pipe(finalize(() => {
            }))
            .subscribe(
                data => {
                    this.listBrand = data.data
                }
            )
    }

    ngOnInit(): void {
        if (this.bookId > 0) {
            this.onGetDetailPublisher(this.bookId);
        }
        this.listItemCategory()
        this.listItemBrand()
    }

}
