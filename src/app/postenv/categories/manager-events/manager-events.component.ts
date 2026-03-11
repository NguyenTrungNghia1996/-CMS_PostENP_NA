import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { AbstractControl, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ToastrService } from 'ngx-toastr';
import { FormService } from 'src/app/core/service/form.service';
import { BreadcrumbItem } from 'src/app/shared/page-title/page-title/page-title.model';
import Swal from 'sweetalert2';
import { PageModel } from '../../models/models';
import { EventsService } from './manager-events.service';

@Component({
  selector: 'app-manager-events',
  templateUrl: './manager-events.component.html',
  styleUrls: ['./manager-events.component.scss'],
  encapsulation: ViewEncapsulation.None,
})
export class ManagerEventsComponent implements OnInit {
  public pageTitle: BreadcrumbItem[] = [];
  public pagingModel: PageModel = new PageModel();
  public formDataEvent: FormGroup;
  public isUpdate: boolean = false;
  public eventId: number = 0;
  public isValidate: boolean = false;

  constructor(
    private _eventServcie: EventsService,
    private _formBuilder: FormBuilder,
    private _modalService: NgbModal,
    private _toastrService: ToastrService,
    private _formService: FormService
  ) {
    this.formDataEvent = this._formBuilder.group({
      id: [null],
      name: ['', [Validators.required, Validators.maxLength(200)]],
      content: [null, [Validators.maxLength(1054)]]
    });
    this.pageTitle = [{ label: 'Quản lý sự kiện', path: '/news/copyright-notice', active: true }];
  }

  get f() {
    return this.formDataEvent.controls;
  }

  onGetListEvent() {
    this._eventServcie.getListEvent(this.pagingModel)
      .subscribe(data => {
        const keySearch = this.pagingModel.keyWord;
        this.pagingModel.result = data.data.result;
        this.pagingModel.firstItemOnPage = data.data.firstItemOnPage;
        this.pagingModel.keyWord = keySearch;
        this.pagingModel.totalRecords = data.data.totalItemCount;
      });
  }

  onGetFormAddOrEditEvent(modal: any, id: number) {
    this.eventId = id;
    if (this.eventId > 0) {
      this.isUpdate = true;
      this.onDetailEvent(id);
      this._modalService.open(modal, { ariaLabelledBy: 'modal-basic-title', size: 'lg' });
    } else {
      this.isUpdate = false;
      this.isValidate = false;
      this.formDataEvent.reset();
      this._modalService.open(modal, { ariaLabelledBy: 'modal-basic-title', size: 'lg' });
    }
  }

  onDeleteEvent(item: any,) {
    Swal.fire({
      title: 'Xóa sự kiện',
      text: 'Bạn có muốn xóa sự kiện',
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
        this.onDelete(item.id);
      }
    });
  }

  onDelete(id: number) {
    this._eventServcie.deleteEvent(id)
      .subscribe(data => {
        this._toastrService.success('Xóa sự kiện thành công!', "Thành công", {
          timeOut: 2000,
        });
        this.onGetListEvent();
      });
  }

  onSubmitAddOrEditEvent() {
    this._formService.onTrimDataForm(this.formDataEvent);
    this.isValidate = true;
    if (this.formDataEvent.valid) {
      if (this.eventId > 0) {
        this._eventServcie.addOrEditEvent(this.formDataEvent.value)
          .subscribe(data => {
            this._toastrService.success('Cập nhật sự kiện thành công!', 'Thành công', {
              timeOut: 2000,
            });
            this.onGetListEvent();
            this._modalService.dismissAll('Thành công !');
            this.isValidate = false;
          });
      } else {
        if (!this.formDataEvent.value.id) {
          this.formDataEvent.value.id = 0;
        }
        this._eventServcie.addOrEditEvent(this.formDataEvent.value)
          .subscribe(data => {
            this._toastrService.success('Thêm mới sự kiện thành công!', 'Thành công', {
              timeOut: 2000,
            })
            this.onGetListEvent();
            this._modalService.dismissAll('Thành công !');
            this.isValidate = false;
          });
      }
    }
  }

  onDetailEvent(id: number) {
    this._eventServcie.detailEvent(id)
      .subscribe(data => {
        this.formDataEvent.patchValue(data.data)
      });
  }

  onPageChange(numberPage: number) {
    this.pagingModel.page = numberPage;
    this.onGetListEvent();
  }

  ngOnInit(): void {
    this.onGetListEvent();
  }
}
