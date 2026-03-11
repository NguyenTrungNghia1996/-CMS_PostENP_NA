import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { NewsNewsroomsJournalistService } from '../news-newsrooms-journalist.service';

@Component({
  selector: 'app-tidings-video',
  templateUrl: './tidings-video.component.html',
  styleUrls: ['./tidings-video.component.scss'],
  encapsulation: ViewEncapsulation.None
})
export class TidingsVideoComponent implements OnInit {

  constructor(
    private _apiService: NewsNewsroomsJournalistService
  ) { }

  ngOnInit(): void {
  }

}
