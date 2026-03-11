import { Component, OnInit } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { environment } from 'src/environments/environment';
import {BreadcrumbItem} from "../../../shared/page-title/page-title/page-title.model";
import { PageModel } from '../../models/models';
import { ManagerNewsService } from './manager-news.service';

@Component({
  selector: 'app-manager-news',
  templateUrl: './manager-news.component.html',
  styleUrls: ['./manager-news.component.scss']
})
export class ManagerNewsComponent implements OnInit {
  pageTitle: BreadcrumbItem[] = [];
  bookNewsList: PageModel = new PageModel();

  baseUrl = environment.apiUrl.substring(0, environment.apiUrl.length - 4);

  constructor (
    private _newsService: ManagerNewsService,
    private _toastr: ToastrService,
  ) {
    this.pageTitle = [{label: 'Quản lý tin tức', path: '/', active: true}];
  }

  onGetListBookNews() {
    this.bookNewsList.keyWord = this.bookNewsList.keyWord.trim();
    this._newsService.getListBookNews(this.bookNewsList)
      .subscribe(data => {
        const keySearch = this.bookNewsList.keyWord;
        this.bookNewsList = data.data;
        this.bookNewsList.keyWord = keySearch;
      }
    )
  }

  onPageChange(numberPage: number) {
    this.bookNewsList.pageNumber = numberPage;
    this.onGetListBookNews();
  }

  ngOnInit(): void {
    this.onGetListBookNews();
  }

}
