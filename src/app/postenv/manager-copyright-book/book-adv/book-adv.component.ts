import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { CroppedEvent } from 'ngx-photo-editor';
import { ToastrService } from 'ngx-toastr';
import { finalize } from 'rxjs/operators';
import { FormService } from 'src/app/core/service/form.service';
import { BreadcrumbItem } from 'src/app/shared/page-title/page-title/page-title.model';
import { environment } from 'src/environments/environment';
import Swal from 'sweetalert2';
import { PageModel } from '../../models/models';
import { ManagerPublisherService } from '../manager-publisher/manager-publisher.service';
import { BookAdvService } from './book-adv.service';

@Component({
  selector: 'app-book-adv',
  templateUrl: './book-adv.component.html',
  styleUrls: ['./book-adv.component.scss']
})
export class BookAdvComponent implements OnInit {
  pageTitle: BreadcrumbItem[] = [];
  pageModel: PageModel = new PageModel();
  baseUrl = environment.apiUrl.substring(0, environment.apiUrl.length - 4);
  formData: FormGroup;
  submited = false;
  currentImage = "";
  imageSrc: any = null;
  positions = [
    { name: "Slider trang chủ", value: 1 },
    { name: "Quảng cáo trên sách nổi bật", value: 2 }
  ];

  constructor(
    private _formBuilder: FormBuilder,
    private _modalService: NgbModal,
    private _router: Router,
    private _publisherService: ManagerPublisherService,
    private _toastr: ToastrService,
    private _formService: FormService,
    private _toastrService: ToastrService,
    private _bookAdvService: BookAdvService
  ) {
    this.pageTitle = [{ label: 'Quảng cáo', path: '/', active: true }];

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

    if (id) {
      this._bookAdvService.onGetDetail(id)
        .subscribe((data) => {
          this.formData.patchValue(data.data);
        });
    }
    this._modalService.open(content, { size: "lg" });
  }
  
  onAddOrEdit() {
    this._formService.onTrimDataForm(this.formData);
    this.submited = true;
    if (this.formData.invalid) {
      return;
    }

    if (!this.formData.value.dataImage && !this.formData.value.image) {
      this._toastr.error('Ảnh sách không được để trống!', 'Lỗi', { timeOut: 2000 });
      return;
    }

    this._bookAdvService.onAddOrEdit(this.formData.value)
    .subscribe(result => {
      this._toastrService.success(`${this.f_value.id ? 'Cập nhật' : 'Thêm mới'} quảng cáo thành công!`, 'Thành công', {
        timeOut: 2000,
      });

      this._modalService.dismissAll('Thành công!');

      this.onGetList();
    });
  }

  onGetList() {
    this._bookAdvService.onGetList(this.pageModel)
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
    this._bookAdvService.onDelete(id)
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

  ngOnInit(): void {
    this.onGetList();
  }
}