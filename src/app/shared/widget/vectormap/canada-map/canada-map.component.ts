import { Component, Input, OnInit } from '@angular/core';
import 'jsvectormap';

@Component({
  selector: 'app-widget-canada-map',
  templateUrl: './canada-map.component.html',
  styleUrls: ['./canada-map.component.scss']
})
export class CanadaMapComponent implements OnInit {

  @Input() width: string = '';
  @Input() height: string = '';
  @Input() options: any = {};
  @Input() mapId: string = "canadamap";

  constructor () { }

  ngOnInit(): void {
  }

}
