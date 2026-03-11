import { Component, OnInit, TemplateRef, ViewEncapsulation } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { BreadcrumbItem } from 'src/app/shared/page-title/page-title/page-title.model';
import { PageModel } from '../../models/editor-office.model';
import { TimePackageModel } from '../../models/time-package.model';
import { TimePackageService } from './time-package.service';
import { finalize } from 'rxjs/operators';
import Swal from 'sweetalert2';
import { ToastrService } from 'ngx-toastr';
import { FormService } from 'src/app/core/service/form.service';

@Component({
    selector: 'app-time-package',
    templateUrl: './time-package.component.html',
    styleUrls: ['./time-package.component.scss'],
    encapsulation: ViewEncapsulation.None,
})
export class TimePackageComponent implements OnInit {
    public pageTitle: BreadcrumbItem[] = [];
    public listData: PageModel = new PageModel();
    public formData: FormGroup;
    public dataModel: TimePackageModel = new TimePackageModel();
    public isSubmit = false;
    public lstDateType = [{
        value: "day",
        text: "Ngày"
    }, {
        value: "month",
        text: "Tháng"
    }, {
        value: "year",
        text: "Năm"
    }];

    constructor(
        private _timePackageService: TimePackageService,
        private _formBuilder: FormBuilder,
        private _modalService: NgbModal,
        private _toastrService: ToastrService,
        private _formService: FormService
    ) {
        this.listData.pageSize = 30;
        this.formData = this._formBuilder.group({
            id: [null],
            name: [null, [Validators.required, Validators.maxLength(250), Validators.minLength(2)]],
            description: [null, [Validators.maxLength(1000)]],
            dateType: [null, [Validators.required]],
            numberOfDate: [null, [Validators.required, Validators.maxLength(10),
            Validators.min(1), Validators.pattern(/^-?(0|[1-9]\d*)?$/)]],
            order: [null, [Validators.pattern("^[0-9]*$"), Validators.min(0), Validators.maxLength(10)]],
        });
        this.pageTitle = [{ label: 'Quản lý thời hạn gói', path: '/', active: true }];
    }

    get f() {
        return this.formData.controls;
    }

    onGetList() {
        this._timePackageService.onGetList(this.listData)
            .subscribe(result => {
                const keySearch = this.listData.keyWord;
                this.listData = result.data;
                this.listData.keyWord = keySearch;
            });
    }

    onOpenDialog(content: TemplateRef<NgbModal>, id?: number) {
        this.isSubmit = false;
        this.formData.reset();
        this.formData.controls["dateType"].setValue(null);
        this.dataModel.id = id;
        if (id) {
            this._timePackageService.onGetDetail(id)
                .subscribe(result => {
                    this.formData.patchValue(result.data);
                });
        }
        this._modalService.open(content, { size: 'lg' });
    }

    onPageChange(numberPage: number) {
        this.listData.pageNumber = numberPage;
        this.onGetList();
    }

    onSubmit() {
        this._formService.onTrimDataForm(this.formData);
        this.dataModel = Object.assign(this.dataModel, this.formData.value as TimePackageModel);
        this.isSubmit = true;
        if (this.formData.valid) {
            this._timePackageService.onAddOrEdit(this.dataModel)
                .pipe(
                    finalize(() => {
                        this.isSubmit = false;
                    }),
                ).subscribe(success => {
                    this.onGetList();
                    if (success.message == "Cập nhật thành công") {
                        this._toastrService.success('Cập nhật thời hạn gói thành công!', 'Thành công', {
                            timeOut: 2000
                        })
                    } else {
                        this._toastrService.success('Thêm mới thời hạn gói thành công', 'Thành công', {
                            timeOut: 2000
                        })
                    }
                    this._modalService.dismissAll();
                });
        }
    }

    onComfirmDelete(item: any) {
        Swal.fire({
            title: 'Xóa thời hạn gói',
            text: "Bạn có muốn xóa thời hạn gói " + item.name,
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
                this._timePackageService.onDelete(item.id)
                    .subscribe(data => {
                        this._toastrService.success('Xóa thời hạn gói thành công!', 'Thành công', {
                            timeOut: 2000,
                        });
                        this.onGetList();
                    });
            }
        });
    }

    ngOnInit(): void {
        this.onGetList();
    }
}
