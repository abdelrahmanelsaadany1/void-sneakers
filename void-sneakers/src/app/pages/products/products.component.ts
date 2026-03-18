import { Component, OnInit, AfterViewInit, OnDestroy, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';

gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.scss']
})
export class ProductsComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('hScrollTrack') trackRef!: ElementRef<HTMLElement>;
  @ViewChild('hScrollSection') hScrollRef!: ElementRef<HTMLElement>;

  all: Product[] = [];
  filtered: Product[] = [];
  activeFilter = 'All';
  filters = ['All', 'Signature', 'Avant-Garde', 'Essential', 'Limited'];

  // Active color per product
  activeColors: Record<string, number> = {};

  constructor(private ps: ProductService) {}

  ngOnInit(): void {
    this.all = this.ps.getAll();
    this.filtered = [...this.all];
    this.all.forEach(p => (this.activeColors[p.id] = 0));
  }

  ngAfterViewInit(): void {
    setTimeout(() => this.initAnimations(), 100);
  }

  setFilter(f: string): void {
    this.activeFilter = f;
    this.filtered = f === 'All' ? [...this.all] : this.all.filter(p => p.category === f);
  }

  setColor(productId: string, idx: number, e: Event): void {
    e.preventDefault();
    e.stopPropagation();
    this.activeColors[productId] = idx;
  }

  getActiveImage(product: Product): string {
    return product.colors[this.activeColors[product.id] ?? 0].image;
  }

  private initAnimations(): void {
    // Page title
    gsap.from('.products-hero__title .split-line span', {
      y: 80, opacity: 0, duration: 1,
      stagger: 0.1, ease: 'power4.out', delay: 0.2
    });

    // Filter reveal
    gsap.from('.filter-btn', {
      y: 20, opacity: 0, duration: 0.6,
      stagger: 0.07, ease: 'power3.out', delay: 0.5
    });

    // Cards reveal
    gsap.utils.toArray<HTMLElement>('.product-card').forEach((card, i) => {
      gsap.from(card, {
        scrollTrigger: { trigger: card, start: 'top 90%' },
        y: 60, opacity: 0, duration: 0.9,
        delay: (i % 3) * 0.1, ease: 'power3.out'
      });
    });

    // Magnetic buttons
    document.querySelectorAll<HTMLElement>('.btn-magnetic').forEach(btn => {
      btn.addEventListener('mousemove', (e: MouseEvent) => {
        const rect = btn.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * 0.3;
        const y = (e.clientY - rect.top - rect.height / 2) * 0.3;
        gsap.to(btn, { x, y, duration: 0.4, ease: 'power2.out' });
      });
      btn.addEventListener('mouseleave', () => {
        gsap.to(btn, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.5)' });
      });
    });
  }

  ngOnDestroy(): void {
    ScrollTrigger.getAll().forEach(t => t.kill());
  }
}
