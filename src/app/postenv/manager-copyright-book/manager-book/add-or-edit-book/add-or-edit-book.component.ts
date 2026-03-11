import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { BreadcrumbItem } from 'src/app/shared/page-title/page-title/page-title.model';
import { ManagerCopyrightBookService } from '../../manager-copyright-book.service';
import { finalize } from 'rxjs/operators';
import { CroppedEvent } from 'ngx-photo-editor';
import { FormService } from 'src/app/core/service/form.service';
import { AuthenticationService } from 'src/app/core/service/auth.service';
import { environment } from 'src/environments/environment';

export function removeSpaces(control: AbstractControl) {
  if (control && control.value && !control.value.replace(/\s/g, '').length) {
    control.setValue('');
  }
  return null;
}

@Component({
  selector: 'app-add-or-edit-book',
  templateUrl: './add-or-edit-book.component.html',
  styleUrls: ['./add-or-edit-book.component.scss'],
  encapsulation: ViewEncapsulation.None
})
export class AddOrEditBookComponent implements OnInit {
  pageTitle: BreadcrumbItem[] = [];
  baseUrl = environment.apiUrl.replace("/api", "");
  bookId: any = null;
  formData: FormGroup;
  submitted: boolean = false;
  isLoading: boolean = false;
  loggedInUser: any = {};
  listAuthor: Array<[]> = [];
  listPublisher: Array<[]> = [];
  listSubject: Array<[]> = [];
  imageChangedEvent: any;
  images: string[] = [];

  constructor(
    private _router: Router,
    private _route: ActivatedRoute,
    private _formBuilder: FormBuilder,
    private _toastr: ToastrService,
    private _bookService: ManagerCopyrightBookService,
    private _authService: AuthenticationService,
    private _formService: FormService
  ) {
    this.loggedInUser = this._authService.currentUser();
    this._route.params.subscribe(val => {
      this.bookId = parseInt(val['id']);
    });
    this.pageTitle = [
      { label: 'Quản lý sách', path: '/copyright-book/manager-book' },
      { label: this.bookId ? 'Cập nhật' : 'Thêm mới', path: '/', active: true }
    ];
    this.formData = this._formBuilder.group(
      {
        id: [null],
        publisherId: [null, [Validators.required]],
        categoryIds: [null, []],
        name: [null, [Validators.required, removeSpaces]],
        authorIds: [null, [Validators.required]],
        description: [null],
        price: [null, [Validators.required, Validators.min(1)]],
        promotionPrice: [null],
        amount: [1, [Validators.required]],
        isHot: [false],
        isNew: [false],
        image: [null],
        fileData: [null],
        order: [null, [Validators.pattern(/^-?(0|[1-9]\d*)?$/), Validators.min(0)]],
        multipleImage: [null],
        multiplefileData: [null],
        yearPublish: [null],
        bookSize: [null],
        bookNumberPage: [null],
        bookCode: [null, [Validators.required]],
      }
    )

    this._route.params.subscribe((params) => {
      this.bookId = params["id"];
    });
  }

  get f() {
    return this.formData.controls;
  }

  onAddOrEdit() {
    this._formService.onTrimDataForm(this.formData);
    this.submitted = true;

    if (this.formData.value.promotionPrice && this.formData.value.promotionPrice >= this.formData.value.price) {
      this._toastr.error('Giá khuyến mãi phải nhỏ hơn giá gốc', 'Lỗi', { timeOut: 2000 });
      return;
    }

    if (!this.formData.value.fileData && !this.formData.value.image) {
      this._toastr.error('Ảnh sách không được để trống!', 'Lỗi', { timeOut: 2000 });
      return;
    }

    if (this.formData.invalid)
      return;

    this._bookService.addOrEdit(this.formData.value)
      .pipe(
        finalize(() => {
          this.submitted = false;
        }),
      ).subscribe(
        data => {
          this._toastr.success(`${this.formData.value.id ? 'Cập nhật' : 'Thêm mới'} sách thành công!`, 'Thành công', {
            timeOut: 2000
          });
          this._router.navigate(['copyright-book/manager-book']).then();
        }
      );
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

  errorHandler($event: any) {
    $event.target.src = '/assets/images/logo/default-image.png';
  }

  getListAuthor() {
    this._bookService.getListAuthor()
      .pipe(finalize(() => { }))
      .subscribe(
        data => {
          this.listAuthor = data.data
        }
      )
  }

  getListPublisher() {
    this._bookService.getListPublisher()
      .pipe(finalize(() => { }))
      .subscribe(
        data => {
          this.listPublisher = data.data
        }
      )
  }

  getListSubject() {
    this._bookService.getListSubject()
      .pipe(finalize(() => { }))
      .subscribe(
        data => {
          this.listSubject = data.data
        }
      )
  }

  onGetDetailPublisher(id: number) {
    this._bookService
      .getDetailById(id)
      .pipe(finalize(() => { }))
      .subscribe((data) => {
        this.formData.patchValue(data.data);
      });
  }

  onBack() {
    this._router.navigate(["copyright-book/manager-book"]).then();
  }

  onFileChange(event: any) {
    let data = [...event.target.files, ...this.formData.value.multiplefileData ?? []];
    this.formData.controls.multiplefileData.setValue(data);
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
      let data = Object.assign([], this.formData.value.multiplefileData);
      data.splice(index, 1)
      this.formData.controls.multiplefileData.setValue(data);
    } else if (type == 1) {
      let data = Object.assign([], this.formData.value.multipleImage);
      data.splice(index, 1);
      this.formData.controls.multipleImage.setValue(data);
    }
  }

  ngOnInit(): void {
    if (this.bookId > 0)
      this.onGetDetailPublisher(this.bookId);

    this.getListAuthor();
    this.getListSubject();
    this.getListPublisher();
  }

}
