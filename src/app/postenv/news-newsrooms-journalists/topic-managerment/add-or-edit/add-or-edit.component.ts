import {Component, EventEmitter, Input, OnInit, Output, ViewEncapsulation} from '@angular/core';
import {AbstractControl, FormBuilder, FormGroup, Validators} from '@angular/forms';
import {NgbModal} from '@ng-bootstrap/ng-bootstrap';
import {ToastrService} from 'ngx-toastr';
import {FormService} from 'src/app/core/service/form.service';
import {CategoryModel} from 'src/app/postenv/models/category';
import {NewsNewsroomsJournalistService} from '../../news-newsrooms-journalist.service';

@Component({
    selector: 'app-add-or-edit-category',
    templateUrl: './add-or-edit.component.html',
    styleUrls: ['./add-or-edit.component.scss'],
    encapsulation: ViewEncapsulation.None,
})
export class AddOrEditComponentTopic implements OnInit {
    public modelCategory: CategoryModel = new CategoryModel();
    public formData: FormGroup;
    @Input() isUpdate: boolean = false;
    public isValidate: boolean = false;
    @Input() idCategory: number = -1;
    @Output() onGetListCategory: EventEmitter<any> = new EventEmitter();
    public listParentCategory: any = [];

    constructor(
        private _formBuilder: FormBuilder,
        private _newsNewsroomsJournalistService: NewsNewsroomsJournalistService,
        private modalService: NgbModal,
        private toastr: ToastrService,
        private _formService: FormService,
    ) {
        this.formData = this._formBuilder.group({
            id: [null],
            name: ['', [Validators.required, Validators.maxLength(250)]],
            description: ['', [Validators.maxLength(1054)]],
            parentId: [null],
        })
    }

    ngOnInit(): void {
        if (this.idCategory > 0) {
            this.onGetDetail(this.idCategory);
            this.onGetParent(this.idCategory);
        } else {
            this.onGetParent(null);
        }
    }

    onAddOrEdit() {
        this._formService.onTrimDataForm(this.formData);
        this.isValidate = true
        if (this.formData.valid) {
            if (this.idCategory > 0) {
                this.formData.value.id = this.idCategory;
                this.modelCategory = this.formData.value;
                this._newsNewsroomsJournalistService.addOrEditCategory(this.modelCategory).pipe().subscribe(data => {
                    this.toastr.success('Cập nhật chủ đề thành công!', 'Thành công', {
                        timeOut: 2000
                    });
                    this.onGetListCategory.emit(null);
                    this.modalService.dismissAll();
                })
            } else {
                this.modelCategory = this.formData.value;
                this._newsNewsroomsJournalistService.addOrEditCategory(this.modelCategory).pipe().subscribe(data => {
                    this.toastr.success('Thêm mới chủ đề thành công!', 'Thành công', {
                        timeOut: 2000
                    });
                    this.onGetListCategory.emit(null);
                    this.modalService.dismissAll();
                });
            }
        }
    }

    onGetDetail(id: number) {
        this._newsNewsroomsJournalistService.onGetDetailCategory(id).pipe().subscribe(data => {
            this.modelCategory = data.data;
            this.formData.patchValue(this.modelCategory);
        })
    }

    onCloseModal() {
        this.modalService.dismissAll();
    }

    get f() {
        return this.formData.controls;
    }

    onGetParent(id: any) {
        this._newsNewsroomsJournalistService.getParents(id).subscribe(data => {
                this.listParentCategory = data.result;
            }
        );
    }
}
