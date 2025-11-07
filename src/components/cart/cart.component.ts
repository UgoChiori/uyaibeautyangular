import { Component, OnInit } from '@angular/core';
import { NgIf, NgFor } from '@angular/common';
import { ProductService, Product } from '../../app/services/product.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [NgIf, NgFor],
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css'],
})
export class CartComponent implements OnInit {
  items: Product[] = [];
  total = 0;

  constructor(private ps: ProductService) {}

  ngOnInit() {
    this.ps.cart$.subscribe((items) => {
      this.items = items;
      this.total = this.ps.getTotal();
    });
  }

  removeItem(product: Product) {
    const index = this.items.indexOf(product);
    if (index > -1) {
      this.ps.removeFromCart(index);
    }
  }

  clearCart() {
    this.ps.clearCart();
  }
}
