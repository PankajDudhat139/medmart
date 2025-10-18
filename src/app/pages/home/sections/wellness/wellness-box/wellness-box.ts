import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-wellness-box',
  imports: [],
  templateUrl: './wellness-box.html',
  styleUrl: './wellness-box.scss'
})
export class WellnessBox {
  @Input() src: string = '';
  @Input() title: string = '';
  @Input() price: string = '';
  @Input() discount: string= '';
}
