import { Component, OnInit, ViewChild, ViewEncapsulation } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { BreadcrumbItem } from 'src/app/shared/page-title/page-title/page-title.model';
import { NewsNewsroomsJournalistService } from '../../news-newsrooms-journalist.service';
import { ToastrService } from 'ngx-toastr';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { environment } from 'src/environments/environment';
import { CroppedEvent } from 'ngx-photo-editor';
import { FormService } from 'src/app/core/service/form.service';
import { Options } from 'ngx-quill-upload';
import { ENUM_SENT_STATUS } from 'src/app/postenv/models/news-managerment';

@Component({
  selector: 'app-add-or-edit-news',
  templateUrl: './add-or-edit.component.html',
  styleUrls: ['./add-or-edit.component.scss'],
  encapsulation: ViewEncapsulation.None,
})

export class AddOrEditComponentNews implements OnInit {
  public idNews: any = null;
  public pageTitle: BreadcrumbItem[] = [];
  public isLoadImage: boolean = false;
  public dataImage: any;
  public listCategory: Array<[]> = [];
  public formData: FormGroup;
  public isValidate: boolean = false;
  private apiBase = environment.apiUrl.substring(0, environment.apiUrl.length - 4);
  public currentImage: any = '';
  public imageChangedEvent: any;
  SENT_STATUS = ENUM_SENT_STATUS;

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
        return this._newsNewsroomsJournalistService.onUploadFile(file).then(result => {
          return this.apiBase + result.data;
        });
      },
      accepts: ['png', 'jpg', 'jpeg', 'jfif']
    } as Options,
  };

  constructor(
    private _router: Router,
    private _activeRoute: ActivatedRoute,
    private _newsNewsroomsJournalistService: NewsNewsroomsJournalistService,
    private _toastr: ToastrService,
    private _formBuilder: FormBuilder,
    private _formService: FormService
  ) {
    this._activeRoute.params.subscribe((params: any) => {
      if (params['id']) {
        this.idNews = parseInt(params['id']);
      }
    });
    this.pageTitle = [{ label: 'Tin tức', path: '/news-newsroom-journalists/news-managerment', active: false }, { label: this.idNews ? 'Cập nhật' : 'Thêm mới', path: '/', active: true }];
    this.formData = this._formBuilder.group({
      id: [null],
      title: ['', [Validators.required, Validators.maxLength(255)]],
      description: ['', [Validators.maxLength(1024)]],
      image: [''],
      content: [''],
      categoriesIds: [null],
      isActive: [true],
      isHot: [true],
      fileData: [],
      tags: [],
      sentStatus: [],
      btvTuChoi: [],
      thuKyTuChoi: [],
    })
  }

  onSelect(event: any) {
    this.imageChangedEvent = event;
  }

  onClick(event: any, type: number): void {
    if (type === 1) {
      event.stopPropagation();
    }
  };

  onAddOrEdit() {
    this.isValidate = true;
    if (!this.formData.value.fileData) {
      this._toastr.error('Ảnh tin tức không được để trống!', 'Lỗi', {
        timeOut: 2000
      });
    }
    this._formService.onTrimDataForm(this.formData);
    if (this.formData.valid && this.formData.value.fileData) {
      this._newsNewsroomsJournalistService.onAddOrEditNews(this.formData.value).pipe().subscribe(data => {
        this._toastr.success(this.idNews ? 'Cập nhật tin tức thành công!' : 'Thêm mới tin tức thành công!', 'Thành công', {
          timeOut: 2000,
        })
        this._router.navigate(['/news-newsroom-journalists/news-managerment']).then();
      });
    };
  };

  onGetListCategoryItem() {
    this._newsNewsroomsJournalistService.getListCategoryItem().pipe().subscribe(data => {
      this.listCategory = data.data;
    });
  };

  onGetDetailNews(id: number) {
    this._newsNewsroomsJournalistService.getDetailNews(id).pipe().subscribe(data => {
      this.currentImage = this.apiBase + data.data.image;
      this.formData.patchValue(data.data);
      this.formData.get('fileData')?.setValue(data.data.image);
    });
  };

  get f() {
    return this.formData.controls;
  };

  get f_value() {
    return this.formData.value;
  };


  errorHandler($event: any) {
    $event.target.src = '/assets/images/logo/default-image.png';
  }

  imageCropped(event: CroppedEvent) {
    if (event.file) {
      if (event.file?.size > 5242880) {
        this._toastr.error('Ảnh tải lên không được vượt quá 5mb!', 'Lỗi', {
          timeOut: 2000
        });
        return;
      };
    }
    this.currentImage = event.base64;
    this.formData.get('fileData')?.setValue(event.file);
  }
  ngOnInit(): void {
    this.onGetListCategoryItem();
    if (this.idNews) {
      this.onGetDetailNews(this.idNews);
    }
  }
}
