import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { PageModel } from '../models/editor-office.model';
import { EditorOfficeService } from './editor-office.service';
import { finalize, retry } from 'rxjs/operators';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { environment } from 'src/environments/environment';
import Swal from 'sweetalert2';
import { BreadcrumbItem } from 'src/app/shared/page-title/page-title/page-title.model';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-editor-office',
  templateUrl: './editor-office.component.html',
  styleUrls: ['./editor-office.component.scss'],
  encapsulation: ViewEncapsulation.None,
})
export class EditorOfficeComponent implements OnInit {
  public listEditorOffice: PageModel = new PageModel();
  public baseUrl = environment.apiUrl.substring(0, environment.apiUrl.length - 4);
  pageTitle: BreadcrumbItem[] = [];
  public idEditorOffice: number = -1;
  public isUpdate: boolean = false;
  constructor(
    private editorOfficeService: EditorOfficeService,
    private _router: Router,
    private toastr: ToastrService,
    private modalService: NgbModal,
  ) {
    this.pageTitle = [{ label: 'Quản lý tòa soạn', path: '/', active: true }];
  }

  ngOnInit(): void {
    this.onGetListEditorOffice();
  }
  onGetListEditorOffice() {
    this.editorOfficeService.getListEditorOffice(this.listEditorOffice)
      .pipe(
        finalize(() => {
        }),
      ).subscribe(
        data => {
          const keySearch = this.listEditorOffice.keyWord;
          this.listEditorOffice = data.data;
          this.listEditorOffice.keyWord = keySearch;
        }
      );
  }
  onPageChange(numberPage: number) {
    this.listEditorOffice.pageNumber = numberPage;
    this.onGetListEditorOffice();
  }
  onRedirectToAdd(id: number) {
    this._router.navigate(['/editor-office/update', id]).then();
  }
  onDeleteEditorOfficeConfirm(item: any,) {
    Swal.fire({
      title: 'Xóa tòa soạn',
      text: 'Bạn có muốn xóa tòa soạn ' + item.name,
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
        this.onDeleteEditorOffice(item.id);
      }
    });
  }
  onDeleteEditorOffice(id: number) {
    this.editorOfficeService.deleteEditorOffice(id).pipe(
      finalize(() => {
      }),
    ).subscribe(
      data => {
        this.toastr.success('Xóa tòa soạn thành công', 'Thành công', {
          timeOut: 3000,
        });
        this.onGetListEditorOffice();
      }
    );
  }
  onGetFormAddOrEdit(content: any, id: number) {
    if (id < 0) {
      this.modalService.open(content, { ariaLabelledBy: 'modal-basic-title', size: 'xl' });
      this.idEditorOffice = id;
      this.isUpdate = false;
    } else {
      this.isUpdate = true;
      this.idEditorOffice = id;
      this.modalService.open(content, { ariaLabelledBy: 'modal-basic-title', size: 'xl' });
    }
  }

  errorHandler($event: any) {
    $event.target.src = '/assets/images/logo/anh_toa_soan.jpg';
  }

}
