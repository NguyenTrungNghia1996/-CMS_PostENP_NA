import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { FormService } from 'src/app/core/service/form.service';
import { BreadcrumbItem } from 'src/app/shared/page-title/page-title/page-title.model';
import { PageModel, TidingsImageModel } from '../../models/tidings-image';
import { ImageTidingsService } from './image-tidings.service';

@Component({
  selector: 'app-image-tidings',
  templateUrl: './image-tidings.component.html',
  styleUrls: ['./image-tidings.component.scss'],
  encapsulation: ViewEncapsulation.None
})
export class ImageTidingsComponent implements OnInit {
  public pageTitle: BreadcrumbItem[] = [];
  public listImageTidings: PageModel = new PageModel();
  formDataImageTidings: FormGroup;
  modelImageTidings: TidingsImageModel = new TidingsImageModel();
  isUpdate = false;

  constructor(
    private _imageTidingsService: ImageTidingsService,
    private _formBuilder: FormBuilder,
    private _formService: FormService
  ) {
    this.pageTitle = [{ label: 'Quản lý tin ảnh', path: '/', active: true }];
    this.formDataImageTidings = this._formBuilder.group({})
  }

  onGetListImageTidings() {
    this.listImageTidings.keyWord = this.listImageTidings.keyWord.trim();
    this._imageTidingsService.getListImageTidings(this.listImageTidings)
      .subscribe(data => {
        const keySearch = this.listImageTidings.keyWord;
        this.listImageTidings.keyWord = keySearch;
        this.listImageTidings = data.data;
      })
  }

  onAddOrEdit() {
    this._formService.onTrimDataForm(this.formDataImageTidings);
  }

  onGetFormAddOrEditImageTidings(modal: any, id: number) {

  }

  ngOnInit(): void {
    this.onGetListImageTidings()
  }

}
