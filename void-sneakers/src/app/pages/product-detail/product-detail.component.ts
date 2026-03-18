import { Component, OnInit, AfterViewInit, OnDestroy, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, ActivatedRoute, Router } from '@angular/router';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ProductService } from '../../services/product.service';
import { Product, ProductColor } from '../../models/product.model';

gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './product-detail.component.html',
  styleUrls: ['./product-detail.component.scss']
})
export class ProductDetailComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('heroImg') heroImgRef!: ElementRef;
  @ViewChild('addBtn') addBtnRef!: ElementRef;

  product!: Product;
  selectedColor!: ProductColor;
  selectedSize: number | null = null;
  added = false;
  relatedProducts: Product[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private ps: ProductService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    const found = this.ps.getById(id!);
    if (!found) { this.router.navigate(['/products']); return; }
    this.product = found;
    this.selectedColor = found.colors[0];
    this.relatedProducts = this.ps.getAll()
      .filter(p => p.id !== found.id)
      .slice(0, 3);
  }

  ngAfterViewInit(): void {
    setTimeout(() => this.initAnimations(), 100);
  }

  private initAnimations(): void {
    // Hero reveal
    gsap.from('.detail-hero__img img', {
      scale: 1.12, duration: 1.4, ease: 'power3.out', delay: 0.1
    });
    gsap.from('.detail-hero__title', {
      y: 80, opacity: 0, duration: 1, ease: 'power4.out', delay: 0.2
    });
    gsap.from('.detail-info > *', {
      y: 40, opacity: 0, duration: 0.8,
      stagger: 0.1, ease: 'power3.out', delay: 0.3
    });

    // Parallax
    gsap.to('.detail-hero__img img', {
      scrollTrigger: {
        trigger: '.detail-hero',
        start: 'top top',
        end: 'bottom top',
        scrub: true
      },
      y: 100
    });

    // Related cards
    gsap.utils.toArray<HTMLElement>('.related-card').forEach((card, i) => {
      gsap.from(card, {
        scrollTrigger: { trigger: card, start: 'top 85%' },
        y: 50, opacity: 0, duration: 0.9,
        delay: i * 0.12, ease: 'power3.out'
      });
    });

    // Magnetic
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

  selectColor(color: ProductColor): void {
    this.selectedColor = color;
    if (this.heroImgRef) {
      gsap.to(this.heroImgRef.nativeElement.querySelector('img'), {
        opacity: 0, scale: 1.05, duration: 0.3,
        onComplete: () => {
          gsap.to(this.heroImgRef.nativeElement.querySelector('img'), {
            opacity: 1, scale: 1, duration: 0.5, ease: 'power2.out'
          });
        }
      });
    }
  }

  selectSize(size: number): void {
    this.selectedSize = size;
  }

  addToCart(): void {
    if (!this.selectedSize) return;
    this.ps.addToCart(this.product, this.selectedSize, this.selectedColor);
    this.added = true;

    gsap.timeline()
      .to(this.addBtnRef.nativeElement, { scale: 0.95, duration: 0.1 })
      .to(this.addBtnRef.nativeElement, { scale: 1, duration: 0.4, ease: 'elastic.out(1, 0.5)' });

    setTimeout(() => (this.added = false), 2500);
  }

  ngOnDestroy(): void {
    ScrollTrigger.getAll().forEach(t => t.kill());
  }
}
