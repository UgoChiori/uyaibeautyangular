// import { Component, OnInit, Inject } from '@angular/core';
// import { CartService } from '../../app/services/cart.service';
// import { Product } from '../../app/services/product.service';
// import { NgFor, NgIf } from '@angular/common';
// @Component({
//   selector: 'app-cart',
//   imports: [NgFor, NgIf],
//   templateUrl: './cart.component.html',
//   styleUrls: ['./cart.component.css']
// })
// export class CartComponent implements OnInit {
//   items: Product[] = [];

//   constructor(@Inject(CartService) public cartService: CartService) {}

//   ngOnInit() {
//     this.items = this.cartService.getCart();
//   }

//   removeItem(product: Product) {
//     this.cartService.removeFromCart(product);
//     this.items = this.cartService.getCart();
//   }

//   clearCart() {
//     this.cartService.clearCart();
//     this.items = [];
//   }
// }
import { Component, OnInit } from '@angular/core';
import { CartService } from '../../app/services/cart.service';
import { Product } from '../../app/services/product.service';
import { NgIf, NgFor } from '@angular/common';

@Component({
  selector: 'app-cart',
  imports: [NgIf, NgFor],
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent implements OnInit {
  items: Product[] = [];

  constructor(private cartService: CartService) {}

 ngOnInit() {
  this.cartService.cart$.subscribe(items => {
    this.items = items;
  });
}


  removeItem(product: any) {
    this.cartService.removeFromCart(product);
    this.items = this.cartService.getCart();
  }

  clearCart() {
    this.cartService.clearCart();
    this.items = [];
  }
}
