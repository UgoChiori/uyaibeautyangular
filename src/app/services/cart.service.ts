// import { Injectable } from '@angular/core';
// import { BehaviorSubject } from 'rxjs';
// import { Product } from './product.service';

// @Injectable({
//   providedIn: 'root'
// })
// export class CartService {
//   private cartItems: Product[] = [];
//   private cartCount = new BehaviorSubject<number>(0);

//   cartCount$ = this.cartCount.asObservable();

//   getCart() {
//     return this.cartItems;
//   }

//   addToCart(product: Product) {
//     this.cartItems.push(product);
//     this.cartCount.next(this.cartItems.length);
//   }

//   removeFromCart(product: Product) {
//     this.cartItems = this.cartItems.filter(p => p !== product);
//     this.cartCount.next(this.cartItems.length);
//   }

//   clearCart() {
//     this.cartItems = [];
//     this.cartCount.next(0);
//   }

//   getItemCount(): number {
//     return this.cartItems.length;
//   }

//   getTotal(): string {
//     const total = this.cartItems.reduce((total, item) => total + (typeof item.price === 'number' ? item.price : Number(item.price) || 0), 0);
//     return new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN' }).format(total);
//   }
// }

import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CartService {
getCart(): any[] {
  return [...this.cartItems];
}

  private cartItems: any[] = [];
  private cartSubject = new BehaviorSubject<any[]>(this.cartItems);

  // 👇🏽 This is the public observable Angular is complaining about
  public cart$ = this.cartSubject.asObservable();

  constructor() {}

  addToCart(item: any) {
    this.cartItems.push(item);
    this.cartSubject.next(this.cartItems);
  }

  removeFromCart(product: any) {
    this.cartItems = this.cartItems.filter(item => item.id !== product.id);
    this.cartSubject.next(this.cartItems);
  }

  clearCart() {
    this.cartItems = [];
    this.cartSubject.next(this.cartItems);
  }

  getItemCount(): number {
    return this.cartItems.length;
  }

  getTotal(): number {
    return this.cartItems.reduce(
      (sum, item) => sum + Number(item.price || 0),
      0
    );
  }

  getCartItems() {
    return [...this.cartItems];
  }
}
