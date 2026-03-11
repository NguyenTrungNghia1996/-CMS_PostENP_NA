import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ToastrService } from 'ngx-toastr';
import { BreadcrumbItem } from 'src/app/shared/page-title/page-title/page-title.model';
import Swal from 'sweetalert2';
import { PageModel } from '../models/editor-office.model';
import { ManagermentSchoolService } from './managerment-school.service';

@Component({
  selector: 'app-managerment-school',
  templateUrl: './managerment-school.component.html',
  styleUrls: ['./managerment-school.component.scss'],
  encapsulation: ViewEncapsulation.None
})
export class ManagermentSchoolComponent implements OnInit {
  pageTitle: BreadcrumbItem[] = [];
  lstSchool: PageModel = new PageModel();
  dataModel: any;
  isView: boolean = false;

  constructor(
    private _managermentSchoolService: ManagermentSchoolService,
    private _modalService: NgbModal,
    private _toastr: ToastrService

  ) {
    this.pageTitle = [{ label: 'Quản lý trường học', path: '/', active: true }];
  }

  ngOnInit(): void {
    this.onGetDataSchool();
  }

  onGetDataSchool() {
    if (this.lstSchool.keyWord) {
      this.lstSchool.keyWord = this.lstSchool.keyWord.trim();
    }
    this._managermentSchoolService.getLstSchool(this.lstSchool).subscribe(success => {
      this.lstSchool.result = success.data.result;
      this.lstSchool.result.forEach((x: any) => {
        if (x.level == 1) {
          x.levelName = 'Tiểu học';
        };
        if (x.level == 2) {
          x.levelName = 'Trung học';
        };
        if (x.level == 3) {
          x.levelName = 'Phổ thông';
        };
        if (x.level == 4) {
          x.levelName = 'Đại học';
        };
      });
      this.lstSchool.totalRecords = success.data.totalItemCount;
      this.lstSchool.firstItemOnPage = success.data.firstItemOnPage;
    })
  }

  onGetDetailSchool(content: any, id: any) {
    this._managermentSchoolService.getDetailSchoolById(id).subscribe(success => {
      this.dataModel = success.data;
      this._modalService.open(content, { ariaLabelledBy: 'modal-basic-title', size: 'lg' });
    })
  }

  onGetFormAddOrEdit(content: any, item: any) {
    if (item) {
      this.onGetDetailSchool(content, item.id);
    } else {
      this._modalService.open(content, { ariaLabelledBy: 'modal-basic-title', size: 'lg' });
    }
  }

  onPaginate(e: any) {
    this.lstSchool.page = e;
    this.onGetDataSchool();
  }

  onDeleteSchool(item: any) {
    Swal.fire({
      title: 'Xóa trường học',
      text: 'Bạn có muốn trường học ?',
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
        this._managermentSchoolService.deleteSchoolById(item.id).subscribe(success => {
          this.onGetDataSchool();
          this._toastr.success('Xóa trường học thành công !', 'Thành công');
        })
      }
    });
  }

  onViewDetail(content: any, item: any, isView: any) {
    this.isView = isView;
    this.onGetDetailSchool(content, item.id);
  }
}
