import { Component, EventEmitter, Input, OnInit, Output, ViewEncapsulation } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ToastrService } from 'ngx-toastr';
import { FormService } from 'src/app/core/service/form.service';
import { ManagermentSchoolService } from '../managerment-school.service';

@Component({
  selector: 'app-add-or-edit-school',
  templateUrl: './add-or-edit-school.component.html',
  styleUrls: ['./add-or-edit-school.component.scss'],
  encapsulation: ViewEncapsulation.None
})
export class AddOrEditSchoolComponent implements OnInit {
  @Output() callbackDataSchool = new EventEmitter<any>();
  @Input() dataModel: any;
  @Input() isView: any;
  formData: FormGroup;
  lstLevelSchool: any = [
    { id: 1, name: 'Tiểu học' },
    { id: 2, name: 'Trung học' },
    { id: 3, name: 'Phổ thông' },
    { id: 4, name: 'Đại học' },
  ];
  lstProvince: any = [];
  lstDistrict: any = [];
  lstWard: any = [];
  isValidate: boolean = false;

  constructor(
    private _modal: NgbModal,
    private _formbuilder: FormBuilder,
    private _magermentSchoolService: ManagermentSchoolService,
    private _formService: FormService,
    private _toastr: ToastrService
  ) {
    this.formData = this._formbuilder.group({
      id: [0],
      name: ['', [Validators.required, Validators.maxLength(250)]],
      provinceId: [null, [Validators.required]],
      districtId: [null, [Validators.required]],
      wardId: [null, [Validators.required]],
      level: [null, [Validators.required]]
    })
  }

  async ngOnInit(): Promise<void> {
    await this.onGetDataProvice();
    if (this.dataModel.districtId) {
      await this.onGetDataDistrict({ value: this.dataModel.provinceId });
    };
    if (this.dataModel.districtId) {
      await this.onGetDataWard({ value: this.dataModel.districtId });
    };
    if (this.dataModel) {
      this.formData.patchValue(this.dataModel);
    }
    if (this.isView) {
      const names = Object.keys(this.valForm);
      names.forEach((x: any) => {
        this.controlForm[`${x}`].disable();
      })
    }
  }

  onSubmit() {
    this.isValidate = true;
    if (this.formData.valid) {
      this._formService.onTrimDataForm(this.formData);
      this._magermentSchoolService.addOrEditSchool(this.formData.value).subscribe(success => {
        this.callbackDataSchool.emit();
        this._toastr.success(this.valForm.id ? 'Cập nhật trường học thành công !' : 'Thêm mới trường học thành công !');
        this._modal.dismissAll();
      })
    };
  }


  onCloseModal() {
    this._modal.dismissAll();
  }

  get valForm() {
    return this.formData.value;
  }

  get controlForm() {
    return this.formData.controls;
  }

  onGetDataProvice() {
    this._magermentSchoolService.getDataProvince().subscribe(result => {
      this.lstProvince = result;
    })
  };

  onGetDataDistrict(item: any) {
    this._magermentSchoolService.getDataDistrict(item.value).subscribe(result => {
      this.lstDistrict = result;
    })
  }

  onGetDataWard(item: any) {
    this._magermentSchoolService.getDataWards(item.value).subscribe(result => {
      this.lstWard = result;
    })
  }


}
