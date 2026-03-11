import { Component, Input, OnInit } from '@angular/core';
import 'jsvectormap';

@Component({
  selector: 'app-widget-russia-map',
  templateUrl: './russia-map.component.html',
  styleUrls: ['./russia-map.component.scss']
})
export class RussiaMapComponent implements OnInit {

  @Input() width: string = '';
  @Input() height: string = '';
  @Input() options: any = {};
  @Input() mapId: string = "russiamap";

  constructor () { }

  ngOnInit(): void {
  }

}
