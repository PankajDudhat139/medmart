import { Component } from '@angular/core';
import { Services } from './sections/services/services';
import { CommonModule } from '@angular/common';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { FormsModule } from '@angular/forms';
import { NzCarouselModule } from 'ng-zorro-antd/carousel';
import { NzRadioModule } from 'ng-zorro-antd/radio';
import { Wellness } from "./sections/wellness/wellness";
import { Faq } from "./sections/faq/faq";

interface serviceData {
  title: string;
  description: string;
}
interface faqsData {
  title: string;
  description: string;
}

@Component({
  standalone: true,
  selector: 'app-home',
  imports: [Services, CommonModule, NzGridModule, FormsModule, NzCarouselModule, NzRadioModule, Wellness, Faq],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class HomeComponent {
  carouselBullets = [1, 2, 3];
  services : serviceData[] = [
    {
      title: "99% Customer Satisfaction",
      description: 'Rated highly for quality & reliability'
    },
    {
      title: "Next-Day Dispatch",
      description: 'Quick, dependable shipping across the UK'
    },
    {
      title: "Safe & Certified",
      description: 'All products meet medical safety standards'
    }
  ]
  faqs : faqsData[] = [
    {
      title: "What payment methods do you accept?",
      description: 'Rated highly for quality & reliability'
    },
    {
      title: "Are your products certified?",
      description: 'Quick, dependable shipping across the UK'
    },
    {
      title: "How long does delivery take?",
      description: 'All products meet medical safety standards'
    },
    {
      title: "What is your return policy?",
      description: 'All products meet medical safety standards'
    },
    {
      title: "Do you offer free shipping?",
      description: 'All products meet medical safety standards'
    },
    {
      title: "How can I contact customer support?",
      description: 'All products meet medical safety standards'
    }
  ]
}
