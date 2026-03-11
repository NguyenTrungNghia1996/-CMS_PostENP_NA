import {Component, OnInit, ViewEncapsulation} from '@angular/core';
import {BreadcrumbItem} from "../../../shared/page-title/page-title/page-title.model";
import {PageModel} from "../../models/models";
import {NewsNewsroomsJournalistService} from "../news-newsrooms-journalist.service";
import {ToastrService} from "ngx-toastr";
import {Router} from "@angular/router";
import {FormService} from "../../../core/service/form.service";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {NgbModal} from "@ng-bootstrap/ng-bootstrap";
import {environment} from "../../../../environments/environment";
import Swal from "sweetalert2";

@Component({
    selector: 'app-news-adv',
    templateUrl: './news-adv.component.html',
    styleUrls: ['./news-adv.component.scss'],
    encapsulation: ViewEncapsulation.None,
})
export class NewsAdvComponent implements OnInit {
    pageTitle: BreadcrumbItem[] = [];
    pageModel: PageModel = new PageModel();
    formData: FormGroup;
    submited = false;
    imageSrc: any = null;
    baseUrl = environment.apiUrl.substring(0, environment.apiUrl.length - 4);
    positions = [
        {name: "Slider trang chủ", value: 1},
        {name: "Quảng cáo trên tin nổi bật", value: 2}
    ];

    constructor(
        private _newsSerice: NewsNewsroomsJournalistService,
        private _toastr: ToastrService,
        private _router: Router,
        private _formService: FormService,
        private _modalService: NgbModal,
        private _formBuilder: FormBuilder,
    ) {
        this.pageTitle = [{label: 'Quảng cáo', path: '/', active: true}];
        this.formData = this._formBuilder.group({
            id: [null],
            title: [null, [Validators.required, Validators.maxLength(200)]],
            description: [null, [Validators.maxLength(1000)]],
            link: [null, [Validators.required]],
            image: [null],
            dataImage: [null],
            position: [null, [Validators.required]],
        });
    }

    get f() {
        return this.formData.controls;
    }

    get f_value() {
        return this.formData.value;
    }

    onOpenDialog(content: any, id?: number) {
        this.formData.reset();
        this.submited = false;
        this.imageSrc = null;
        if (id) {
            this._newsSerice.getDetailAdv(id)
                .subscribe((data) => {
                    this.formData.patchValue(data.data);
                });
        }
        this._modalService.open(content, {size: "lg"});
    }

    onAddOrEdit() {
        this._formService.onTrimDataForm(this.formData);
        this.submited = true;
        if (this.formData.invalid) {
            return;
        }

        if (!this.formData.value.dataImage && !this.formData.value.image) {
            this._toastr.error('Ảnh sách không được để trống!', 'Lỗi', {timeOut: 2000});
            return;
        }

        this._newsSerice.addEditAdv(this.formData.value)
            .subscribe(result => {
                this._toastr.success(`${this.f_value.id ? 'Cập nhật' : 'Thêm mới'} quảng cáo thành công!`, 'Thành công', {
                    timeOut: 2000,
                });

                this._modalService.dismissAll('Thành công!');
                this.onGetList();
            });
    }

    errorHandler($event: any) {
        $event.target.src = '/assets/images/default/default.png';
    }

    onSelect(event: any) {
        if (event.target.files && event.target.files[0]) {
            const file = event.target.files[0];

            this.f.dataImage.setValue(file);

            const reader = new FileReader();
            reader.onload = () => this.imageSrc = reader.result;

            reader.readAsDataURL(file);
        }
    }

    onGetList() {
        this._newsSerice.getListAdv(this.pageModel)
            .subscribe(
                result => {
                    const keySearch = this.pageModel.keyWord;
                    this.pageModel = result.data;
                    this.pageModel.keyWord = keySearch;
                }
            );
    }

    onDelete(item: any) {
        Swal.fire({
            title: 'Xóa quảng cáo',
            text: 'Bạn có muốn xóa quảng cáo ' + item.title,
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
                this.onDeleteConfirm(item.id);
            }
        });
    }

    onDeleteConfirm(id: number) {
        this._newsSerice.deleteAdv(id)
            .subscribe(
                data => {
                    this._toastr.success('Xóa quảng cáo thành công', 'Thành công', {
                        timeOut: 3000,
                    });
                    this.onGetList();
                }
            );
    }

    onPageChange(numberPage: number) {
        this.pageModel.pageNumber = numberPage;
        this.onGetList();
    }

    ngOnInit(): void {
        this.onGetList();
    }

}
