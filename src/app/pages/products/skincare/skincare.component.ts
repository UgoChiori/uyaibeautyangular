import { Component, OnInit } from '@angular/core';
import { NgFor } from '@angular/common';
import { Product, ProductService } from '../../../services/product.service';

@Component({
  selector: 'app-skincare',
  standalone: true,
  imports: [NgFor],
  templateUrl: './skincare.component.html',
  styleUrls: ['./skincare.component.css']
})
export class SkincareComponent implements OnInit {
  skincareProducts: Product[] = [];

  constructor(private ps: ProductService) {}

  ngOnInit() {
    this.skincareProducts = this.ps.getSkinCare();
  }

  addToCart(skincareProducts: Product) {
    console.log('Added to cart:', skincareProducts);
    this.ps.addToCart(skincareProducts);
  }
}
