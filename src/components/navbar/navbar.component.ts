import { Component, OnInit } from '@angular/core';
import { Router, RouterLink } from "@angular/router";
import { CommonModule } from '@angular/common';
import { ProductService } from '../../app/services/product.service';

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

  constructor(private productService: ProductService, private router: Router) {}

  ngOnInit(): void {

    this.productService.cart$.subscribe((items: any[]) => {
      this.cartItems = items;
      this.cartCount = this.productService.getItemCount();
      this.cartTotal = Number(this.productService.getTotal());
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
    this.productService.removeFromCart(productId);
  }

  goToCart(): void {
    this.router.navigate(['/cart']);
  }
}
