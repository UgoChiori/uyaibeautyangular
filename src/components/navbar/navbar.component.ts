import { Component, OnInit } from '@angular/core';
import { Router, RouterLink } from "@angular/router";
import { CartService } from '../../app/services/cart.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit {
  showDropdown = false;
  isMenuOpen = false;
  cartCount = 0; 
  cartTotal = 0;
  cartItems: any[] = [];
  isCartOpen: boolean = false;

  constructor(public cartService: CartService, private router: Router) {}

  ngOnInit(): void {

    this.cartService.cart$.subscribe((items: any[]) => {
      this.cartItems = items;
      this.cartCount = this.cartService.getItemCount();
      this.cartTotal = Number(this.cartService.getTotal());
    });
  }

  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
  }

  closeMenu(): void {
    this.isMenuOpen = false;
    document.body.style.overflow = 'auto';
  }

  toggleCart(): void {
    this.isCartOpen = !this.isCartOpen;
  }

  removeItem(productId: number): void {
    this.cartService.removeFromCart(productId);
  }

  goToCart(): void {
    this.router.navigate(['/cart']);
  }
}
