import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { BreadcrumbItem } from 'src/app/shared/page-title/page-title/page-title.model';
import { environment } from 'src/environments/environment';
import { NewsNewsroomsJournalistService } from '../../news-newsrooms-journalist.service';

@Component({
  selector: 'app-add-or-edit-video',
  templateUrl: './add-or-edit-video.component.html',
  styleUrls: ['./add-or-edit-video.component.scss'],
  encapsulation: ViewEncapsulation.None
})
export class AddOrEditVideoComponent implements OnInit {
  pageTitle: BreadcrumbItem[] = [];
  baseApi = environment.apiUrl.replace('/api', '');
  videoDetail: any;
  isShowImage: boolean = false;
  formDataVideo: FormGroup;
  isShowVideo: boolean = false;
  srcImageDefaultVideo = '/assets/images/play-outline.png';
  lstCategoryVideo: any;
  lstPublisherVideo: any;
  isValidate: boolean = false;
  constructor(
    private _route: ActivatedRoute,
    private _apiService: NewsNewsroomsJournalistService,
    private _formBuilder: FormBuilder,
    private _toastr: ToastrService,
    private _router: Router
  ) {
    this.formDataVideo = this._formBuilder.group({
      id: [null],
      title: [null, [Validators.maxLength(255), Validators.required]],
      content: [null, []],
      path: [null, []],
      categoryIds: [null, []],
      journalistIds: [null, []],
      thumbnail: [null],
      fileData: [null, []],
      fileDataThumbnail: [null, []],
      resetImage: [null],
      resetVideo: [null]
    });
    this._route.params.subscribe(params => {
      this.formDataVideo.controls.id.setValue(params['id']);
    })
    this.pageTitle = [{ label: 'Video', path: '/', active: false }], { label: this.formDataVideo.value.id == null ? 'Cập nhật' : 'Thêm mới', path: '/', active: true };

  }

  onHanlderErrorImage($event: any) {
    $event.target.src = "/assets/images/default-thumbnail.jpg";
  }

  onSelectFileVideo(fileVideo: any) {
    const fileVideoDefault = fileVideo.target.files[0];
    const mimeType = fileVideo.target.files[0].type;
    this.formDataVideo.controls.fileData.setValue(fileVideoDefault)
    if (mimeType.match(/video\/*/) == null) {
      this._toastr.error('File tải lên không phải file video', 'Lỗi tải file', {
        timeOut: 2000,
      });
      return;
    }

    if (fileVideo.target.files && fileVideoDefault) {
      const reader = new FileReader();
      reader.readAsDataURL(fileVideoDefault);
      reader.onload = (event: any) => {
        this.formDataVideo.controls.path.setValue(event.currentTarget.result);
      };
      this.isShowVideo = true;
    };
  }

  onRemoveVideo() {
    this.formDataVideo.controls.path.setValue(null);
    this.formDataVideo.controls.fileData.setValue(null);
    this.formDataVideo.controls.resetVideo.setValue('');
    this.isShowVideo = false;
  }

  onSelectImagVideo(fileImage: any) {
    const fileImageData = fileImage.target.files[0];
    const mimeType = fileImage.target.files[0].type;
    if (mimeType.match(/image\/*/) == null) {
      this._toastr.error('File tải lên không phải file ảnh', 'Lỗi tải file', {
        timeOut: 2000,
      });
      return;
    };
    this.formDataVideo.controls.fileDataThumbnail.setValue(fileImageData);
    if (fileImage.target.files && fileImageData) {
      const reader = new FileReader();
      reader.readAsDataURL(fileImageData);
      reader.onload = (event: any) => {
        this.formDataVideo.controls.thumbnail.setValue(event.currentTarget.result);
      };
      this.isShowImage = true;
    };
  }

  onRemoveImage() {
    this.formDataVideo.controls.thumbnail.setValue(null);
    this.formDataVideo.controls.fileDataThumbnail.setValue(null);
    this.formDataVideo.controls.resetImage.setValue('');
    this.isShowImage = false;
  }

  onGetLstCate() {
    this._apiService.getLstCateVideo().subscribe(success => {
      this.lstCategoryVideo = success.result;
    });
  }

  onGetLstPublisher() {
    this._apiService.getLstJournalistVideo().subscribe(success => {
      this.lstPublisherVideo = success.data;
    });
  }

  onAddOrEditVideo() {
    this.isValidate = true;
    if (!this.formDataVideo.value.fileData && !this.formDataVideo.value.fileDataThumbnail) {
      this._toastr.warning('Ảnh video và video không được để trống', 'Lỗi');
      return
    }
    if (this.formDataVideo.valid) {
      this._apiService.addOrEditVideo(this.formDataVideo).subscribe(data => {
        this.onBackManagerVideo();
        this._toastr.success(`${this.formDataVideo.value.id ? 'Cập nhật video thành công' : 'Thêm mới video thành công'}`, 'Thành công');
      });
    }
  }

  onBackManagerVideo() {
    this._router.navigate(['/news-newsroom-journalists/video']).then();
  }

  onGetDetailVideo() {
    this._apiService.getDetailDataVideo(this.formDataVideo.value.id).subscribe(data => {
      data.data.path = this.baseApi + data.data.path;
      data.data.thumbnail = this.baseApi + data.data.thumbnail;
      this.formDataVideo.patchValue(data.data);
    })
  }

  get f() {
    return this.formDataVideo.controls;
  }
  ngOnInit(): void {
    if (this.formDataVideo.value.id) {
      this.onGetDetailVideo();
    }
    this.onGetLstCate();
    this.onGetLstPublisher();
  }

}
