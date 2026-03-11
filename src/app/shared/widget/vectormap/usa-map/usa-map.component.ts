import { Component, Input, OnInit } from '@angular/core';
import 'jsvectormap';

@Component({
  selector: 'app-widget-usa-map',
  templateUrl: './usa-map.component.html',
  styleUrls: ['./usa-map.component.scss']
})
export class UsaMapComponent implements OnInit {

  @Input() width: string = '';
  @Input() height: string = '';
  @Input() options: any = {};
  @Input() mapId: string = "usamap";

  constructor () { }

  ngOnInit(): void {
  }

}
