import { Component } from '@angular/core';
import { NzDropDownModule } from 'ng-zorro-antd/dropdown';
import { NzIconModule } from 'ng-zorro-antd/icon';

@Component({
  selector: 'app-header',
  imports: [NzDropDownModule, NzIconModule],
  templateUrl: './header.html',
  styleUrl: './header.scss'
})
export class Header {

}
