import { CurrencyPipe, NgFor } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Product, ProductService } from '../../../services/product.service';

@Component({
  selector: 'app-diffusers',
  imports: [NgFor, CurrencyPipe],
  templateUrl: './diffusers.component.html',
  styleUrl: './diffusers.component.css'
})
export class DiffusersComponent implements OnInit {
  diffusers: Product[] = []

  

  constructor(private ps: ProductService) {
    // add to cart function
    this.addToCart = this.addToCart.bind(this);
    console.log(this.diffusers, 'diffusers' );
  }

  ngOnInit() {
    this.diffusers = this.ps.getDiffusers();
  }

  addToCart(diffuser: Product) {
    console.log('Adding to cart:', diffuser);
    this.ps.addToCart(diffuser);
  }
}
