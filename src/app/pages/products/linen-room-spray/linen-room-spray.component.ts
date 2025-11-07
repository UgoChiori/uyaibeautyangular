import { Component, OnInit } from '@angular/core';
import { NgFor } from '@angular/common';
import { ProductService, Product } from '../../../services/product.service';

@Component({
  selector: 'app-linen-room-spray',
  standalone: true,
  imports: [NgFor],
  templateUrl: './linen-room-spray.component.html',
  styleUrls: ['./linen-room-spray.component.css']
})
export class LinenRoomSprayComponent implements OnInit {
  sprays: Product[] = [];

  constructor(private ps: ProductService) {}

  ngOnInit() {
    this.sprays = this.ps.getLinenRoomSpray(); 
  }

  addToCart(product: Product) {
    console.log('Added to cart:', product.name);
    this.ps.addToCart(product);
  }
}
