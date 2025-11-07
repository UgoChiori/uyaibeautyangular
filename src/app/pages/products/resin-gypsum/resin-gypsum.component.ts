// import { NgFor } from '@angular/common';
// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-resin-gypsum',
//   imports: [NgFor],
//   templateUrl: './resin-gypsum.component.html',
//   styleUrl: './resin-gypsum.component.css'
// })
// export class ResinGypsumComponent {

// }


import { CurrencyPipe, NgFor } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Product, ProductService } from '../../../services/product.service';

@Component({
  selector: 'app-resin-gypsum',
  imports: [NgFor, CurrencyPipe],
  templateUrl: './resin-gypsum.component.html',
  styleUrls: ['./resin-gypsum.component.css'] 
})
export class ResinGypsumComponent implements OnInit {
  artworks: Product[] = []

  

  constructor(private ps: ProductService) {
    // add to cart function
    this.addToCart = this.addToCart.bind(this);
    console.log(this.artworks, 'artworks' );
  }

  ngOnInit() {
    this.artworks = this.ps.getResinGypsum();
  }

  addToCart(artworks: Product) {

    console.log('Adding to cart:', artworks);
     this.ps.addToCart(artworks);
  }
}
