
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  getItems() {
    throw new Error('Method not implemented.');
  }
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
