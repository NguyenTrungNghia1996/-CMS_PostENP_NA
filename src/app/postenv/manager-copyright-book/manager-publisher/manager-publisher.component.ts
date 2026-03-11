import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { BreadcrumbItem } from 'src/app/shared/page-title/page-title/page-title.model';
import { environment } from 'src/environments/environment';
import { PageModel } from '../../models/publisher';
import { ManagerPublisherService } from './manager-publisher.service';
import { finalize } from 'rxjs/operators';
import Swal from 'sweetalert2';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-manager-publisher',
  templateUrl: './manager-publisher.component.html',
  styleUrls: ['./manager-publisher.component.scss'],
  encapsulation: ViewEncapsulation.None,
})
export class ManagerPublisherComponent implements OnInit {
  pageTitle: BreadcrumbItem[] = [];
  public listPublisher: PageModel = new PageModel();
  public baseUrl = environment.apiUrl.substring(0, environment.apiUrl.length - 4);
  isUpdate = false;
  public formDataPublisher: FormGroup;
  isValidate = false;

  constructor( 
    private _formBuilder: FormBuilder,
    private modalService: NgbModal,
    private _router: Router,
    private _publisherService: ManagerPublisherService,
    private _toastr: ToastrService,
  ) {
    this.formDataPublisher = this._formBuilder.group({
      id: [null],
      name: [null],
      introduce: [null],
      phone: [null],
      email: [null],
      address: [null],
      image: [null],
    });
    this.pageTitle = [{ label: 'Quản lý nhà xuất bản', path: '/', active: true }];
  }

  onGetListPublisher() {
    this._publisherService.getListBookPublisher(this.listPublisher).pipe(
      finalize(() => {
      }),
    ).subscribe(
      data => {
        const keySearch = this.listPublisher.keyWord;
        this.listPublisher = data.data;
        this.listPublisher.keyWord = keySearch;
      }
    );
  }

  onDeletePublisherConfirm(item: any) {
    Swal.fire({
      title: 'Xóa nhà xuất bản',
      text: 'Bạn có muốn xóa nhà xuất bản ' + item.name,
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
        this.onDeletePublisher(item.id);
      }
    });
  }

  onDeletePublisher(id: number) {
    this._publisherService.deleteBookPublisher(id).pipe(
      finalize(() => {
      }),
    ).subscribe(
      data => {
        this._toastr.success('Xóa nhà xuất bản thành công', 'Thành công', {
          timeOut: 3000,
        });
        this.onGetListPublisher();
      }
    );
  }

  onOpenDialog(content: any, id?: number) {
    this.modalService.open(content, { ariaLabelledBy: 'modal-basic-title', size: 'lg' });
  }
  
  onRedirectAddOrEditPublisher(id: any) {
    if (!id) {
      this._router.navigate(["copyright-book/publisher/add"]).then();
    } else {
      this._router.navigate(["copyright-book/publisher/update", id]).then();
    }
  }

  get f() {
    return this.formDataPublisher.controls;
  }

  onPageChange(numberPage: number) {
    this.listPublisher.pageNumber = numberPage;
    this.onGetListPublisher();
  }

  ngOnInit(): void {
    this.onGetListPublisher();
  }

}
