import { Component } from '@angular/core';
import { NzTabsModule } from 'ng-zorro-antd/tabs';
import { WellnessBox } from './wellness-box/wellness-box';
import { CommonModule } from '@angular/common';
import { NzGridModule } from 'ng-zorro-antd/grid';


interface wellnessData {
  title: string;
  src: string;
  price: string;
  discount: string;
}

@Component({
  selector: 'app-wellness',
  imports: [NzTabsModule, WellnessBox, CommonModule, NzGridModule],
  templateUrl: './wellness.html',
  styleUrl: './wellness.scss'
})
export class Wellness {
  data: wellnessData[] = [
    {
      title: "Surgical Hand Gloves",
      src: "../../../../../assets/images/white_gloves.jpg",
      price: "$49.50",
      discount: ""
    },
    {
      title: "Clinical Stethoscope",
      src: "../../../../../assets/images/image_not_found.jpg",
      price: "$49.50",
      discount: ""
    },
    {
      title: "Digital Thermometer",
      src: "../../../../../assets/images/meter.jpg",
      price: "$49.50",
      discount: "20% Off"
    },
    {
      title: "Digital Thermometer",
      src: "../../../../../assets/images/digital_thermo.jpg",
      price: "$49.50",
      discount: ""
    },
    {
      title: "Digital Thermometer",
      src: "../../../../../assets/images/meter.jpg",
      price: "$49.50",
      discount: "20% Off"
    },
    {
      title: "First Medicine Aid Kit",
      src: "../../../../../assets/images/kit.jpg",
      price: "$49.50",
      discount: ""
    },
    {
      title: "Pills Bottle",
      src: "../../../../../assets/images/tablets.jpg",
      price: "$49.50",
      discount: ""
    },
    {
      title: "Surgical Face Mask",
      src: "../../../../../assets/images/masks.jpg",
      price: "$49.50",
      discount: ""
    }
  ]
}
