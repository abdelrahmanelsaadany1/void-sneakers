import { Injectable, signal } from '@angular/core';
import { Product, CartItem, ProductColor } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class ProductService {

  private readonly products: Product[] = [
    {
      id: 'void-01',
      name: 'VOID-01',
      subtitle: 'The Origin',
      price: 420,
      description: 'Where darkness was first woven into form.',
      longDescription: 'The inaugural silhouette. Born from negative space, the VOID-01 is a study in restraint — hand-stitched kangaroo leather upper, a sole carved from obsidian rubber compounds, and a silhouette that casts shadows like architecture. For those who understand that true luxury is the absence of excess.',
      colors: [
        { name: 'Obsidian', hex: '#1a1a1a', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=90' },
        { name: 'Cream', hex: '#f0ece4', image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800&q=90' },
        { name: 'Gold', hex: '#c9a96e', image: 'https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=800&q=90' }
      ],
      sizes: [38, 39, 40, 41, 42, 43, 44, 45, 46],
      category: 'Signature',
      featured: true,
      year: '2024',
      material: 'Kangaroo Leather',
      sole: 'Obsidian Rubber'
    },
    {
      id: 'void-02',
      name: 'VOID-02',
      subtitle: 'The Phantom',
      price: 580,
      description: 'Presence felt before it is seen.',
      longDescription: 'The second chapter in the VOID canon. A phantom silhouette with exaggerated proportions — the VOID-02 walks the line between footwear and sculpture. Full-grain nubuck with laser-etched paneling, floating midsole technology, and a heel counter that catches light like polished obsidian.',
      colors: [
        { name: 'Midnight', hex: '#0d0d1a', image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800&q=90' },
        { name: 'Ash', hex: '#888880', image: 'https://images.unsplash.com/photo-1584735175315-9d5df23be620?w=800&q=90' },
        { name: 'Blood', hex: '#5c1a1a', image: 'https://images.unsplash.com/photo-1512374382149-233c42b6a83b?w=800&q=90' }
      ],
      sizes: [38, 39, 40, 41, 42, 43, 44, 45],
      category: 'Signature',
      featured: true,
      year: '2024',
      material: 'Full-grain Nubuck',
      sole: 'Floating EVA'
    },
    {
      id: 'void-03',
      name: 'VOID-03',
      subtitle: 'The Wraith',
      price: 680,
      description: 'Light passes through. It does not stop here.',
      longDescription: 'Semi-translucent mesh panels reveal the internal skeleton — a skeleton that was never meant to be hidden. The VOID-03 is transparency as philosophy. Gore-Tex inner lining, titanium lace hardware, and a two-layer outsole that whispers across any surface.',
      colors: [
        { name: 'Ghost', hex: '#e8e4dc', image: 'https://images.unsplash.com/photo-1543508282-6319a3e2621f?w=800&q=90' },
        { name: 'Smoke', hex: '#4a4a4a', image: 'https://images.unsplash.com/photo-1556906781-9a412961a28c?w=800&q=90' },
        { name: 'Void', hex: '#050505', image: 'https://images.unsplash.com/photo-1605348532760-6753d2c43329?w=800&q=90' }
      ],
      sizes: [39, 40, 41, 42, 43, 44, 45, 46],
      category: 'Avant-Garde',
      featured: false,
      year: '2024',
      material: 'Translucent Mesh / Gore-Tex',
      sole: 'Two-layer Carbon'
    },
    {
      id: 'void-04',
      name: 'VOID-04',
      subtitle: 'The Monolith',
      price: 780,
      description: 'Some things are too large for explanation.',
      longDescription: 'Maximum expression. The VOID-04 features a towering platform construction in raw concrete-finish rubber, a hand-painted upper in zero-VOC pigments, and an interior lined with Japanese rice paper. This is not footwear. This is monument.',
      colors: [
        { name: 'Concrete', hex: '#8a8a80', image: 'https://images.unsplash.com/photo-1539185441755-769473a23570?w=800&q=90' },
        { name: 'Ink', hex: '#0a0a14', image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&q=90' },
        { name: 'Rust', hex: '#7a3b1e', image: 'https://images.unsplash.com/photo-1562183241-b937e9d4177f?w=800&q=90' }
      ],
      sizes: [40, 41, 42, 43, 44, 45],
      category: 'Avant-Garde',
      featured: true,
      year: '2024',
      material: 'Hand-painted Leather',
      sole: 'Concrete-finish Platform'
    },
    {
      id: 'void-05',
      name: 'VOID-05',
      subtitle: 'The Echo',
      price: 340,
      description: 'Every step leaves something behind.',
      longDescription: 'The most accessible expression of the VOID philosophy. Clean low-profile construction in soft-tanned vegetable leather, a barely-there sole unit, and tonal stitching that disappears into the surface. The Echo is silence in motion.',
      colors: [
        { name: 'Natural', hex: '#d4c4a8', image: 'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=800&q=90' },
        { name: 'Onyx', hex: '#111111', image: 'https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=800&q=90' },
        { name: 'Clay', hex: '#a67c5b', image: 'https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?w=800&q=90' }
      ],
      sizes: [37, 38, 39, 40, 41, 42, 43, 44, 45, 46],
      category: 'Essential',
      featured: false,
      year: '2024',
      material: 'Vegetable-tanned Leather',
      sole: 'Minimal Profile Rubber'
    },
    {
      id: 'void-06',
      name: 'VOID-06',
      subtitle: 'The Specter',
      price: 920,
      description: 'The rarest form of luxury: invisibility.',
      longDescription: 'The apex of VOID craftsmanship. The VOID-06 is constructed by a single artisan over 40 hours — hand-lasted, hand-stitched, hand-finished. Crocodile-embossed calf leather, 18-karat gold hardware, and a bespoke last exclusive to this silhouette. Each pair is numbered.',
      colors: [
        { name: 'Shadow', hex: '#1e1e20', image: 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=800&q=90' },
        { name: 'Ivory', hex: '#f5f0e8', image: 'https://images.unsplash.com/photo-1597045566677-8cf032ed6634?w=800&q=90' }
      ],
      sizes: [39, 40, 41, 42, 43, 44, 45],
      category: 'Limited',
      featured: true,
      year: '2024',
      material: 'Crocodile-embossed Calf',
      sole: 'Hand-carved Leather'
    }
  ];

  cart = signal<CartItem[]>([]);
  cartOpen = signal<boolean>(false);

  getAll(): Product[] {
    return this.products;
  }

  getById(id: string): Product | undefined {
    return this.products.find(p => p.id === id);
  }

  getFeatured(): Product[] {
    return this.products.filter(p => p.featured);
  }

  addToCart(product: Product, size: number, color: ProductColor): void {
    const existing = this.cart().find(
      item => item.product.id === product.id && item.size === size && item.color.name === color.name
    );
    if (existing) {
      this.cart.update(items =>
        items.map(item =>
          item === existing ? { ...item, quantity: item.quantity + 1 } : item
        )
      );
    } else {
      this.cart.update(items => [...items, { product, size, quantity: 1, color }]);
    }
    this.cartOpen.set(true);
  }

  removeFromCart(index: number): void {
    this.cart.update(items => items.filter((_, i) => i !== index));
  }

  updateQuantity(index: number, qty: number): void {
    if (qty <= 0) {
      this.removeFromCart(index);
      return;
    }
    this.cart.update(items =>
      items.map((item, i) => i === index ? { ...item, quantity: qty } : item)
    );
  }

  get cartTotal(): number {
    return this.cart().reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  }

  get cartCount(): number {
    return this.cart().reduce((sum, item) => sum + item.quantity, 0);
  }

  toggleCart(): void {
    this.cartOpen.update(v => !v);
  }
}
