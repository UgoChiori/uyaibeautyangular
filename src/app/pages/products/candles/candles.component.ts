import { Component, OnInit } from '@angular/core';
import { ProductService, Product } from '../../../services/product.service';
import { CurrencyPipe, NgFor } from '@angular/common';

@Component({
  selector: 'app-candles',
  imports: [NgFor, CurrencyPipe],
  templateUrl: './candles.component.html',
  styleUrls: ['./candles.component.css']
})
export class CandlesComponent implements OnInit {
  candles: Product[] = [
     {
      name: 'Arit',
      meaning: 'Mercy / Kindness',
      scent: 'Soft amber, vanilla, and white musk.',
      story: 'Gentle warmth that fills a room quietly — the calm kindness that lingers long after.',
      image: 'assets/images/aritcandle.jpeg',
      price: "24.99",
      currency: "NGN"
    },
    {
      name: 'Emana',
      meaning: 'Gift / Blessing',
      scent: 'Honeyed fig, bergamot, and amber.',
      story: 'A golden blend that feels like sunlight — a scent that reminds you, life is a gift.',
      image: 'assets/images/emanacandle.jpeg',
        price: "24.99",
      currency: "NGN"
    },
  ];

  constructor(private ps: ProductService) {
    // add to cart function
    this.addToCart = this.addToCart.bind(this);
    console.log(this.candles, 'candles' );
  }

  ngOnInit() {
    this.candles = this.ps.getCandles();
  }

  addToCart(candle: Product) {
    console.log('Adding to cart:', candle);
    this.ps.addToCart(candle);
  }
}
