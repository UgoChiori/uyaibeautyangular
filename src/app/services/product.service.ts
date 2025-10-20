// src/app/services/product.service.ts
import { Injectable } from '@angular/core';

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
  private candles: Product[] = [
    {
      name: 'Arit',
      meaning: 'Mercy / Kindness',
      scent: 'Soft amber, vanilla, and white musk.',
      story:
        'Gentle warmth that fills a room quietly — the calm kindness that lingers long after.',
      image: '/images/aritcandle.jpeg',
      price: '24.99',
      currency: 'NGN',
    },
    {
      name: 'Emana',
      meaning: 'Gift / Blessing',
      scent: 'Honeyed fig, bergamot, and amber.',
      story:
        'A golden blend that feels like sunlight — a scent that reminds you, life is a gift.',
      image: '/images/emanacandle.jpeg',
      price: '24.99',
      currency: 'NGN',
    },
    {
      name: 'Adiaha',
      meaning: 'First Daughter',
      scent: 'Sage, lavender, and cedarwood.',
      story:
        'Slow breaths, steady peace — fragrance that teaches the art of stillness.',
      image: '/images/adiahacandle.jpeg',
      price: '24.99',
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
      price: '24.99',
      currency: 'NGN',
    },
    {
      name: 'Rocky Mountain',
      story:
        'A handcrafted resin art piece inspired by the rugged beauty of mountain landscapes.',
      image: '/images/rockymount.png',
      scent: '',
      meaning: '',
      price: '24.99',
      currency: 'NGN',
    },
    {
      name: 'Woman',
      story: 'A handcrafted resin art piece inspired by tranquil water.',
      image: '/images/woman.png',
      scent: '',
      meaning: '',
      price: '24.99',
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
  ];
  private aromatherapy: Product[] = [
    {
      name: 'Cloud Mist',
      meaning: '',
      scent: 'White musk, cotton blossom, and soft sandalwood.',
      story:
        'Light and airy — the freshness of clean sheets drifting through open windows on a quiet morning.',
      image: '/images/cloudmist.png', price: '14.99', currency: 'NGN',  
  
    },
    {name: 'Pure Linen',
      meaning: '',
      scent: 'Fresh lime, green tea, and a hint of jasmine.',
      story:
        'Crisp and revitalizing — the scent of citrus in a gentle breeze under the warm sun.',
      image: '/images/purelinen.png', price: '14.99', currency: 'NGN',  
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
}
