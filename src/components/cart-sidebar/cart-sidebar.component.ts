import { Component } from '@angular/core';
import { CartService } from '../../app/services/cart.service';

@Component({
  selector: 'app-cart-sidebar',
  templateUrl: './cart-sidebar.component.html',
  styleUrls: ['./cart-sidebar.component.css']
})
export class CartSidebarComponent {
  isCartOpen = false;

  constructor(public cartService: CartService) {}

  get cartItems() {
    return this.cartService.getItems();
  }

  get cartTotal() {
    return this.cartService.getTotal();
  }

  toggleCart() {
    this.isCartOpen = !this.isCartOpen;
  }

  removeItem(id: number) {
    this.cartService.removeFromCart(id);
  }
}
