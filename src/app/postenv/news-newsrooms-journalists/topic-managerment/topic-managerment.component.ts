import {Component, OnInit, ViewEncapsulation} from '@angular/core';
import {Router} from '@angular/router';
import {NgbModal} from '@ng-bootstrap/ng-bootstrap';
import {ToastrService} from 'ngx-toastr';
import {BreadcrumbItem} from 'src/app/shared/page-title/page-title/page-title.model';
import Swal from 'sweetalert2';
import {PageModelCategory} from '../../models/category';
import {NewsNewsroomsJournalistService} from '../news-newsrooms-journalist.service';
import {ColumnMode, SelectionType} from "@swimlane/ngx-datatable";

@Component({
    selector: 'app-topic-managerment',
    templateUrl: './topic-managerment.component.html',
    styleUrls: ['./topic-managerment.component.scss'],
    encapsulation: ViewEncapsulation.None,
})
export class TopicManagermentComponent implements OnInit {
    public pageTitle: BreadcrumbItem[] = [];
    public listCategory: PageModelCategory = new PageModelCategory();
    public isUpdate: boolean = false;
    public idCategory: number = -1;
    public ColumnMode = ColumnMode;
    public SelectionType = SelectionType;

    constructor(
        private toastr: ToastrService,
        private router: Router,
        private _newsNewsroomsJournalistService: NewsNewsroomsJournalistService,
        private _modalService: NgbModal
    ) {
        this.listCategory.pageSize = 10000;
        this.pageTitle = [{label: 'Chủ đề', path: '/', active: true}];
    }

    ngOnInit(): void {
        this.onGetListCategory(null);
    }

    onGetListCategory(action: any) {
        this.listCategory.keyWord = this.listCategory.keyWord.trim();
        this._newsNewsroomsJournalistService.getListTopic(this.listCategory).pipe().subscribe(data => {
            this.listCategory.result = data.data.result;
            this.listCategory.totalItemCount = data.data.totalItemCount;
            this.listCategory.firstItemOnPage = data.data.firstItemOnPage;
        })
    }

    onTreeAction(event: any) {
        const index = event.rowIndex;
        const row = event.row;
        if (row.treeStatus === 'collapsed') {
            row.treeStatus = 'expanded';
        } else {
            row.treeStatus = 'collapsed';
        }
        this.listCategory.result = [...this.listCategory.result];
    }

    onGetFormAddOrEdit(content: any, idCategory: number) {
        this.idCategory = idCategory;
        if (idCategory > 0) {
            this._modalService.open(content, {ariaLabelledBy: 'modal-basic-title', size: 'lg'})
            this.isUpdate = true
        } else {
            this._modalService.open(content, {ariaLabelledBy: 'modal-basic-title', size: 'lg'})
            this.isUpdate = false
        }
    }

    onDeleteCategory(item: any) {
        Swal.fire({
            title: 'Xóa chủ đề',
            text: 'Bạn có muốn xóa chủ đề',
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
                this._newsNewsroomsJournalistService.deleteCategory(item.id).pipe().subscribe(data => {
                    this.toastr.success('Xóa chủ đề thành công!', 'Thành công', {
                        timeOut: 2000,
                    });
                    this.onGetListCategory(null);
                })
            }
        });
    }

    onPageChange(numberPage: number) {
        this.listCategory.page = numberPage;
        this.onGetListCategory(null);
    }
}
