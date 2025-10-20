// import { NgStyle } from '@angular/common';
// import { CurrencyPipe, NgFor } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
featuredProducts: any;

  constructor() { 
    this.featuredProducts = [
   {
    name: "Adiaha",
    meaning: "First Daughter",
    scent: "Coffee • Cream • Vanilla",
    image: "/images/adiahacandle.jpeg",
  },
   {
    name: "Arit",
    meaning: "Mercy / Kindness",
    scent: "Amber • Vanilla • Musk",
    image: "/images/aritcandle.jpeg",
  },
  {
    name: "Emana",
    meaning: "Rebirth",
    scent: "Honey • Fig • Bergamot",
    image: "/images/emanadiffuser.jpeg",
  },
    ];
  
  }

}
