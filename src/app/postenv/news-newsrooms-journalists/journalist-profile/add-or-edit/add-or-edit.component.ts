import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import moment from 'moment';
import { CroppedEvent } from 'ngx-photo-editor';
import { ToastrService } from 'ngx-toastr';
import { FormService } from 'src/app/core/service/form.service';
import { BreadcrumbItem } from 'src/app/shared/page-title/page-title/page-title.model';
import { environment } from 'src/environments/environment';
import { Options } from 'ngx-quill-upload';
import { NewsNewsroomsJournalistService } from '../../news-newsrooms-journalist.service';

@Component({
  selector: 'app-add-or-edit-journalist',
  templateUrl: './add-or-edit.component.html',
  styleUrls: ['./add-or-edit.component.scss'],
  encapsulation: ViewEncapsulation.None,
})
export class AddOrEditComponentJournalist implements OnInit {
  public pageTitle: BreadcrumbItem[] = [];
  public imageChangedEvent: any;
  public currentImage: any;
  public ojbDateMax: any;
  public listEditorial: Array<[]> = [];
  public formData: FormGroup;
  public minDate: any = {
    day: 1,
    month: 1,
    year: 1910,
  };
  public isValidate: boolean = false;
  public idJounarlist: any = null;
  public baseApi = environment.apiUrl.substring(0, environment.apiUrl.length - 4);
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
        return this._newsNewsroomsJournalistService.onUploadFilePublisingOffice(file).then(result => {
          return this.baseApi + result.data;
        });
      },
      accepts: ['png', 'jpg', 'jpeg', 'jfif']
    } as Options,
  };

  constructor(
    private toastr: ToastrService,
    private activatedRoute: ActivatedRoute,
    private _formBuilder: FormBuilder,
    private _newsNewsroomsJournalistService: NewsNewsroomsJournalistService,
    private _router: Router,
    private _formService: FormService
  ) {
    this.activatedRoute.params.subscribe(params => {
      if (params['id']) {
        this.idJounarlist = parseInt(params['id']);
      }
    });
    const dateConvert = moment(new Date().setDate(new Date().getDate() - 1)).format('DD/MM/yyyy')
    const dateSplit = dateConvert.split('/');
    const objectDateMax = {
      day: parseInt(dateSplit[0]),
      month: parseInt(dateSplit[1]),
      year: parseInt(dateSplit[2]),
    }
    this.ojbDateMax = objectDateMax;
    this.pageTitle = [{ label: 'Profile nhà báo', path: '/news-newsroom-journalists/journalist-profile', active: false }, { label: this.idJounarlist ? 'Cập nhật' : 'Thêm mới', path: '/', active: true }];
    this.formData = this._formBuilder.group({
      id: [this.idJounarlist],
      fullName: ['', [Validators.required, Validators.maxLength(250)]],
      phone: ['', [Validators.maxLength(200), Validators.pattern("^[0-9]*$")]],
      email: ['', [Validators.pattern("^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$"), Validators.maxLength(250)]],
      address: ['', [Validators.maxLength(250)]],
      image: [],
      birthDay: [null],
      description: [''],
      fileData: [],
      order: [0, [Validators.min(0)]],
    });
  };

  ngOnInit(): void {
    if (this.idJounarlist) {
      this.onGetDetailJounarlist(this.idJounarlist);
    }
  };

  onSelect(event: any) {
    this.imageChangedEvent = event;
  };

  errorHandler($event: any) {
    $event.target.src = '/assets/images/logo/default-image.png';
  };


  imageCropped(event: CroppedEvent) {
    this.currentImage = event.base64;
    if (event.file) {
      if (event.file?.size > 5242880) {
        this.toastr.error('Ảnh tải lên không được vượt quá 5mb!', 'Lỗi', {
          timeOut: 2000
        });
        return;
      }
    }
    this.formData.get('fileData')?.setValue(event.file);
  };

  get f() {
    return this.formData.controls;
  };
  onRemoveSpace() {
    this._formService.onTrimDataForm(this.formData);

  }
  onAddOrEdit() {
    this.isValidate = true;
    this._formService.onTrimDataForm(this.formData);
    if (this.formData.valid) {
      if (typeof this.formData.value.birthDay === 'string') {
        const dateConvert = this.formData.value.birthDay.split('/');
        const objsDateConvert = {
          day: parseInt(dateConvert[0]),
          month: parseInt(dateConvert[1]),
          year: parseInt(dateConvert[2]),
        }
        this.formData.value.birthDay = objsDateConvert;
      }
      if (this.formData.value.birthDay != null && typeof this.formData.value.birthDay === 'object') {
        this.formData.value.birthDay = this.getDate;
      };
      if (this.idJounarlist) {
        this.formData.value.id = this.idJounarlist;
      }
      this._newsNewsroomsJournalistService.onAddOrEditJournalist(this.formData.value).pipe().subscribe(data => {
        this.toastr.success(this.idJounarlist ? "Cập nhật profile nhà báo thành công!" : 'Thêm profile nhà báo thành công!', 'Thành công', {
          timeOut: 2000
        });
        this._router.navigate(['/news-newsroom-journalists/journalist-profile']).then();
      });
    }
  };

  get getDate() {
    return `${this.formData.value.birthDay.day}/${this.formData.value.birthDay.month}/${this.formData.value.birthDay.year}`;
  };

  onGetDetailJounarlist(id: number) {
    this._newsNewsroomsJournalistService.getDetailJounarlist(id).pipe().subscribe(data => {
      if (data.data.birthDay) {
        const date = moment(data.data.birthDay).format('DD/MM/yyyy').split('/')
        const objectDate = {
          day: parseInt(date[0]),
          month: parseInt(date[1]),
          year: parseInt(date[2]),
        }
        data.data.birthDay = objectDate;
      }
      this.currentImage = this.baseApi + data.data.image;
      this.formData.patchValue(data.data);
    })
  };

}
