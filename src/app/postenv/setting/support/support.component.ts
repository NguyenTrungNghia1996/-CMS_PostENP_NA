import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ToastrService } from 'ngx-toastr';
import { BreadcrumbItem } from 'src/app/shared/page-title/page-title/page-title.model';

@Component({
  selector: 'app-support',
  templateUrl: './support.component.html',
  styleUrls: ['./support.component.scss'],
  encapsulation: ViewEncapsulation.None,
})
export class SupportComponent implements OnInit {
  public pageTitle: BreadcrumbItem[] = [];

  constructor(
    private _toastr: ToastrService,
    private modalService: NgbModal,
  ) {
    this.pageTitle = [{ label: 'Trợ giúp', path: '/', active: true }];
  }

  ngOnInit(): void {
  }
  onOpenDialogSupport(content: any) {
    this.modalService.open(content, { ariaLabelledBy: 'modal-basic-title', size: 'lg' });
  }

  onFileProgress(event: any,) {
    // this.showImage = true;
    const mimeType = event.target.files[0].type;
    if (event.target.files && event.target.files[0]) {
      const reader = new FileReader();
      reader.readAsDataURL(event.target.files[0]);
      reader.onload = (event) => {
        // this.imageDetail = event.target?.result;
        // this._changeDetectorRef.detectChanges();
      };
    }
    const sizeInBytes: number = event.target.files[0].size;
    if (sizeInBytes > 5242880) {
      this._toastr.error('File tải lên không được vượt quá 5mb', 'Lỗi', {
        timeOut: 2000
      });
    }
  }
  onCloseModal() {
    this.modalService.dismissAll('close');
  }
}
