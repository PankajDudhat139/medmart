import { Component, Input } from '@angular/core';
import { NzCollapseModule } from 'ng-zorro-antd/collapse';
import { NzIconModule } from 'ng-zorro-antd/icon';
@Component({
  selector: 'app-faq',
  imports: [NzCollapseModule, NzIconModule],
  templateUrl: './faq.html',
  styleUrl: './faq.scss'
})
export class Faq {
  @Input() title: string = '';
  @Input() description: string = '';
}
