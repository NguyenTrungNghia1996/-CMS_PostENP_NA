import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DomSanitizer } from '@angular/platform-browser';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { ModelAds } from 'src/app/postenv/models/ads';
import { BreadcrumbItem } from 'src/app/shared/page-title/page-title/page-title.model';
import { AdvertisementService } from '../advertisement.service';
import { environment } from 'src/environments/environment';
import { FormService } from 'src/app/core/service/form.service';

@Component({
  selector: 'app-add-or-edit-advertisement',
  templateUrl: './add-or-edit-advertisement.component.html',
  styleUrls: ['./add-or-edit-advertisement.component.scss'],
  encapsulation: ViewEncapsulation.None,
})
export class AddOrEditAdvertisementComponent implements OnInit {
  public pageTitle: BreadcrumbItem[] = [];
  public isUpdate: boolean = false;
  public idAds: number = 0;
  public modelAds: ModelAds = new ModelAds();
  public dataImage: any;
  private isLoading: boolean = false;
  public listLocaltionShow: any = [];
  public listTypeLink: any = [];
  public formDataAds: FormGroup;
  public isValidate: boolean = false;
  public baseEnv = environment.apiUrl.substring(0, environment.apiUrl.length - 4);

  constructor(
    private sanitizer: DomSanitizer,
    private router: Router,
    private toastr: ToastrService,
    private formBuilder: FormBuilder,
    private adsService: AdvertisementService,
    private activatedRoute: ActivatedRoute,
    private _formService: FormService
  ) {

    this.activatedRoute.params.subscribe(params => {
      this.idAds = params['id'];
    });
    this.formDataAds = this.formBuilder.group({
      id: [null],
      title: [null, [Validators.required, Validators.minLength(2), Validators.maxLength(250)]],
      link: [null, [Validators.maxLength(250)]],
      locationShow: [null],
      image: [null],
      description: [null, [Validators.maxLength(1054)]],
      typeLink: [null],
      width: [null, [Validators.pattern("^[0-9]*$")]],
      height: [null, [Validators.pattern("^[0-9]*$")]],
      active: [true],
      order: [null, [Validators.pattern("^[0-9]*$")]],
    });
    this.pageTitle = [{ label: 'Quảng cáo', path: '/setting/advertisement' },
    { label: this.isUpdate ? 'Cập nhật' : 'Thêm mới', path: '/', active: true }];
    this.listLocaltionShow = [
      {
        id: 1,
        name: 'Slide trang chủ',
        value: 'slide'
      },
    ];
    this.listTypeLink = [
      {
        id: 1,
        name: "Mở một trang mới",
        value: '_blank'
      },
      {
        id: 2,
        name: 'Trang hiện tại',
        value: '_self'
      }
    ];
  }

  ngOnInit(): void {
    if (this.idAds > 0) {
      this.onGetDetailAds(this.idAds);
      this.isUpdate = true;
    }
  }

  onSelect(event: any) {
    const sizeImage = event.addedFiles[0].size;
    if (sizeImage > 5242880) {
      this.toastr.error('Ảnh tải lên không được vượt quá 5mb!', 'Lỗi', {
        timeOut: 2000,
      });
      this.isLoading = false;
      return
    }
    this.modelAds.fileData = event.addedFiles[0];
    this.isLoading = false;
  }

  onRemove(event: any) {
    this.modelAds.fileData = undefined;
    this.modelAds.image = '';
  }

  onClick(event: any): void {
    event.stopPropagation();
  }

  onAddOrEditAds() {
    this._formService.onTrimDataForm(this.formDataAds);
    this.isValidate = true;
    if (!this.modelAds.fileData) {
      this.toastr.error('Ảnh không được để trống!', 'Lỗi', {
        timeOut: 2000,
      });
    }
    this.modelAds = Object.assign(this.modelAds, this.formDataAds.value as ModelAds);
    if (this.formDataAds.valid && this.modelAds.fileData) {
      if (this.idAds > 0) {
        this.modelAds.id = this.idAds;
        this.adsService.addOrEditAdvertisement(this.modelAds)
        .subscribe(
          data => {
            this.toastr.success('Cập nhật quảng cáo thành công!', 'Thành công', {
              timeOut: 2000,
            });
            this.onBack();
          })
      } else {
        this.adsService.addOrEditAdvertisement(this.modelAds)
        .subscribe(
          data => {
            this.toastr.success('Thêm mới quảng cáo thành công!', 'Thành công', {
              timeOut: 2000,
            });
            this.onBack();
          })
      }
    }
  }

  getPreviewUrl() {
    if (!this.isLoading) {
      this.isLoading = true;
      if (typeof this.modelAds.fileData == "string")
        this.dataImage = this.sanitizer.bypassSecurityTrustStyle(`url('${this.baseEnv + this.modelAds.fileData}')`);
      else
        this.dataImage = this.sanitizer.bypassSecurityTrustStyle('url(' + URL.createObjectURL(this.modelAds.fileData) + ')');
    }
    return this.dataImage;
  }

  onGetDetailAds(id: number) {
    this.adsService.getDetailAdvertisement(id)
    .subscribe(
      data => {
        this.formDataAds.patchValue(data.data)
        this.modelAds.fileData = data.data.image;
      })
  }

  onBack() {
    this.router.navigate(['/setting/advertisement']).then();
  }

  get f() {
    return this.formDataAds.controls;
  }

}
