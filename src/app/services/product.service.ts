// src/app/services/product.service.ts
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface Product {
  name: string;
  meaning?: string;
  scent: string;
  story: string;
  image: string;
  price?: string;
  currency?: string;
}

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private cart: Product[] = [];
  private cartSubject = new BehaviorSubject<Product[]>([]);
  cart$ = this.cartSubject.asObservable();

  private candles: Product[] = [
    {
      name: 'Arit',
      meaning: 'Mercy / Kindness',
      scent: 'Soft amber, vanilla, and white musk.',
      story:
        'Gentle warmth that fills a room quietly — the calm kindness that lingers long after.',
      image: '/images/aritcandle.jpeg',
      price: '24000',
      currency: 'NGN',
    },
    {
      name: 'Emana',
      meaning: 'Gift / Blessing',
      scent: 'Honeyed fig, bergamot, and amber.',
      story:
        'A golden blend that feels like sunlight — a scent that reminds you, life is a gift.',
      image: '/images/emanacandle.jpeg',
      price: '24000',
      currency: 'NGN',
    },
    {
      name: 'Adiaha',
      meaning: 'First Daughter',
      scent: 'Sage, lavender, and cedarwood.',
      story:
        'Slow breaths, steady peace — fragrance that teaches the art of stillness.',
      image: '/images/adiahacandle.jpeg',
      price: '30000',
      currency: 'NGN',
    },
    {
      name: 'Ima',
      meaning: 'Love',
      scent: 'Jasmine, rose, and sandalwood.',
      story: 'Soft and radiant — the quiet beauty of love in its purest form.',
      image: '/images/imacandle.jpeg',
      price: '24.99',
      currency: 'NGN',
    },
    {
      name: 'Yamma',
      meaning: 'Joy / Brightness',
      scent: 'Citrus zest, neroli, and ginger.',
      story:
        'Lively and luminous — a bright scent that smiles before you even light it.',
      image: '/images/yammacandle.jpeg',
      price: '24.99',
      currency: 'NGN',
    },
    {
      name: 'Dara',
      meaning: 'Goodness / Happiness',
      scent: 'Linen, sea salt, and white tea.',
      story:
        'Clean, airy, and full of peace — the scent of simple, everyday joy.',
      image: '/images/daracandle.jpeg',
      price: '24.99',
      currency: 'NGN',
    },
  ];

  private diffusers: Product[] = [
    {
      name: 'Arit',
      meaning: 'Kindness',
      scent: 'Creamy coffee, tonka, and vanilla.',
      story: 'Warm, familiar, comforting — the scent of kindness at dawn.',
      image: '/images/aritdiffuser.jpeg',
      price: '24.99',
      currency: 'NGN',
    },
    {
      name: 'Emana',
      meaning: 'Gift',
      scent: 'Honey, citrus, and amber.',
      story:
        'Golden, smooth, and balanced — a scent that feels like gratitude in the air.',
      image: '/images/emanadiffuser.jpeg',
      price: '24.99',
      currency: 'NGN',
    },
    {
      name: 'Nkoyo',
      meaning: 'Patience',
      scent: 'Eucalyptus, vetiver, and sage.',
      story: 'Balance and still air — the calm within chaos.',
      image: '/images/nkoyodiffuser.jpeg',
      price: '24.99',
      currency: 'NGN',
    },
    {
      name: 'Ima',
      meaning: 'Love',
      scent: 'Jasmine, rosewood, and musk.',
      story: 'Soft love that fills the air, not the silence.',
      image: '/images/imadiffuser.jpeg',
      price: '24.99',
      currency: 'NGN',
    },
  ];
  private artworks: Product[] = [
    {
      name: 'Ocean Calm',
      story: 'A handcrafted resin art piece inspired by tranquil waters.',
      image: '/images/oceancalm.png',
      scent: '',
      meaning: '',
      price: '89,999',
      currency: 'NGN',
    },
    {
      name: 'Rocky Mountain',
      story:
        'A handcrafted resin art piece inspired by the rugged beauty of mountain landscapes.',
      image: '/images/rockymount.png',
      scent: '',
      meaning: '',
      price: '124,999',
      currency: 'NGN',
    },
    {
      name: 'Woman',
      story: 'A handcrafted resin art piece inspired by tranquil water.',
      image: '/images/woman.png',
      scent: '',
      meaning: '',
      price: '149,999',
      currency: 'NGN',
    },
    {
      name: 'Vintage Blue',
      story: ' A handcrafted resin art piece inspired by tranquil waters.',
      image: '/images/vintageblue.png',
      scent: '.',
      meaning: 'Tranquility / Serenity',
      price: '119,999',
      currency: 'NGN',
    },
    {
      name: 'Sunset Glow',
      story: 'A handcrafted resin art piece inspired by tranquil waters.',
      image: '/images/sunsetglow.png',
      scent: '',
      meaning: '',
      price: '99,999',
      currency: 'NGN',
    },
    {
      name: 'Forest Whisper',
      story: 'A handcrafted resin art piece inspired by tranquil waters.',
      image: '/images/forestwhisper.png',
      scent: '',
      meaning: '',
      price: '124,999',
      currency: 'NGN',
    },
  ];
  private skincareProducts: Product[] = [
    {
      name: 'Radiant Glow Serum',
      meaning: 'Brightness / Vitality',
      scent: 'Citrus and white tea',
      story:
        'A blend that revives tired skin — glow that feels like morning light.',
      image: '/images/radiantglow.png',
    },
    {
      name: 'Calm Dew Moisturizer',
      meaning: 'Peace / Hydration',
      scent: 'Aloe and cucumber essence',
      story: 'Soothing hydration for calm, balanced skin.',
      image: '/images/calmdew.png',
    },
    {
      name: 'Velvet Night Cream',
      meaning: 'Rest / Renewal',
      scent: 'Lavender and vanilla',
      story: 'A nightly ritual of repair — soft dreams in a jar.',
      image: '/images/velvetnight.png',
    },
    {
      name: 'Fresh Start Cleanser',
      meaning: 'Purity / Freshness',
      scent: 'Green tea and mint',
      story: 'A refreshing cleanse to start your day anew.',
      image: '/images/freshstart.png',
    },
    {
      name: 'Hydra Boost Toner',
      meaning: 'Balance / Hydration',
      scent: 'Rose water and chamomile',
      story: 'A balancing act for hydrated, radiant skin.',
      image: '/images/hydraboost.png',
    },
    {
      name: 'Silk Touch Exfoliator',
      meaning: 'Smoothness / Renewal',
      scent: 'Jojoba beads and citrus',
      story: 'Gentle exfoliation for silky, renewed skin.',
      image: '/images/silktouch.png',
    },
    {
      name: 'Gentle Glow Exfoliator',
      meaning: 'Radiance / Renewal',
      scent: 'Coconut and vanilla',
      story: 'A gentle scrub that reveals your skin’s natural glow.',
      image: '/images/gentleglow.png',
    },
    {
      name: 'Soothing Aloe Gel',
      meaning: 'Calm / Hydration',
      scent: 'Fresh aloe and cucumber',
      story: 'Cooling relief for irritated or sun-exposed skin.',
      image: '/images/soothingaloe.png',
    },
    {
      name: 'Nourishing Lip Balm',
      meaning: 'Protection / Softness',
      scent: 'Beeswax and shea butter',
      story: 'A protective balm that keeps lips soft and hydrated.',
      image: '/images/nourishinglipbalm.png',
    },
    {
      name: '',
      meaning: '',
      scent: '',
      story: '',
      image: '',
    },
    {
      name: '',
      meaning: '',
      scent: '',
      story: '',
      image: '',
    },
  ];
  private aromatherapy: Product[] = [
    {
      name: 'Cloud Mist',
      meaning: '',
      scent: 'White musk, cotton blossom, and soft sandalwood.',
      story:
        'Light and airy — the freshness of clean sheets drifting through open windows on a quiet morning.',
      image: '/images/cloudmist.png',
      price: '14.99',
      currency: 'NGN',
    },
    {
      name: 'Pure Linen',
      meaning: '',
      scent: 'Fresh lime, green tea, and a hint of jasmine.',
      story:
        'Crisp and revitalizing — the scent of citrus in a gentle breeze under the warm sun.',
      image: '/images/purelinen.png',
      price: '14.99',
      currency: 'NGN',
    },
    {
      name: 'Lavender Breeze',
      meaning: '',
      scent: 'Lavender, chamomile, and bergamot.',
      story:
        'Calming and soothing — a gentle breeze carrying the scent of a blooming lavender field at dusk.',
      image: '/images/lavenderbreeze.png',
      price: '14.99',
      currency: 'NGN',
    },
    {
      name: 'Citrus Fresh',
      meaning: '',
      scent: 'Zesty orange, lemon verbena, and a touch of mint.',
      story: '',
      image: '/images/citrusfresh.png',
      price: '14.99',
      currency: 'NGN',
    },
    {
      name: 'Eucalyptus Calm',
      meaning: '',
      scent: 'Eucalyptus, mint, and a hint of pine.',
      story:
        'Refreshing and invigorating — the crisp scent of eucalyptus leaves in a cool forest breeze.',
      image: '/images/eucalyptuscalm.png',
      price: '14.99',
      currency: 'NGN',
    },
    {
      name: 'Rose Garden',
      meaning: '',
      scent: 'Fresh rose petals, geranium, and a touch of vanilla.',
      story:
        'Romantic and uplifting — the scent of a blooming rose garden on a sunny spring day.',
      image: '/images/rosegarden.png',
      price: '14.99',
      currency: 'NGN',
    },
    {
      name: 'Ocean Breeze',
      meaning: '',
      scent: 'Sea salt, driftwood, and a hint of citrus.',
      story:
        'Cool and refreshing — the invigorating scent of ocean air and sun-kissed shores.',
      image: '/images/oceanbreeze.png',
      price: '14.99',
      currency: 'NGN',
    },
  ];

  getCandles() {
    return this.candles;
  }
  getDiffusers() {
    return this.diffusers;
  }
  getResinGypsum() {
    return this.artworks;
  }
  getLinenRoomSpray() {
    return this.aromatherapy;
  }
  getSkinCare() {
    return this.skincareProducts;
  }

  addToCart(product: Product) {
    console.log('Product added to cart:', product);
    this.cart.push(product);
    this.saveCart();
    this.cartSubject.next([...this.cart]);
  }

  removeFromCart(productId: number) {
    this.cart = this.cart.filter((_, index) => index !== productId);
    this.saveCart();
    this.cartSubject.next([...this.cart]);
  }

  getCartItems(): Product[] {
    return this.cart;
  }

  getItemCount(): number {
    return this.cart.length;
  }

  getTotal(): number {
    return this.cart.reduce(
      (total, product) =>
        total + (product.price ? parseFloat(product.price) : 0),
      0
    );
  }

  private saveCart() {
    localStorage.setItem('cart', JSON.stringify(this.cart));
  }

  private loadCart() {
    const cartData = localStorage.getItem('cart');
    if (cartData) {
      this.cart = JSON.parse(cartData);
      this.cartSubject.next([...this.cart]);
    }
  }

  clearCart() {
    this.cart = [];
    localStorage.removeItem('cart');
    this.cartSubject.next([]);
  }

  constructor() {
    this.loadCart();
  }
}
