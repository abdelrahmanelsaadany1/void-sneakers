import { Component, OnInit, OnDestroy, ElementRef, ViewChild, AfterViewInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive, Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { Subscription } from 'rxjs';
import gsap from 'gsap';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
    <nav class="navbar" #navbar>
      <div class="navbar__logo" routerLink="/">
        <span class="navbar__logo-text">VOID</span>
      </div>

      <div class="navbar__links" #links>
        <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact:true}" class="navbar__link">
          <span>Home</span>
        </a>
        <a routerLink="/products" routerLinkActive="active" class="navbar__link">
          <span>Collection</span>
        </a>
        <a routerLink="/about" routerLinkActive="active" class="navbar__link">
          <span>About</span>
        </a>
      </div>

      <div class="navbar__actions">
        <button class="navbar__cart-btn" (click)="toggleCart()">
          <span class="navbar__cart-label">Cart</span>
          <span class="navbar__cart-count" *ngIf="productService.cartCount > 0">
            {{ productService.cartCount }}
          </span>
        </button>
        <button class="navbar__menu-btn" #menuBtn (click)="toggleMenu()">
          <span class="navbar__menu-line" #line1></span>
          <span class="navbar__menu-line" #line2></span>
        </button>
      </div>

      <!-- Mobile Menu -->
      <div class="navbar__mobile" #mobileMenu>
        <div class="navbar__mobile-noise"></div>
        <div class="navbar__mobile-links">
          <a routerLink="/" class="navbar__mobile-link" (click)="closeMenu()">
            <span class="navbar__mobile-num">01</span>
            <span class="navbar__mobile-text">Home</span>
          </a>
          <a routerLink="/products" class="navbar__mobile-link" (click)="closeMenu()">
            <span class="navbar__mobile-num">02</span>
            <span class="navbar__mobile-text">Collection</span>
          </a>
          <a routerLink="/about" class="navbar__mobile-link" (click)="closeMenu()">
            <span class="navbar__mobile-num">03</span>
            <span class="navbar__mobile-text">About</span>
          </a>
        </div>
        <div class="navbar__mobile-footer">
          <p class="label-caps" style="color: var(--grey-text)">VOID — SS2024</p>
        </div>
      </div>
    </nav>
  `,
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('navbar') navbarRef!: ElementRef<HTMLElement>;
  @ViewChild('mobileMenu') mobileMenuRef!: ElementRef<HTMLElement>;
  @ViewChild('line1') line1Ref!: ElementRef<HTMLElement>;
  @ViewChild('line2') line2Ref!: ElementRef<HTMLElement>;

  productService = inject(ProductService);
  private router = inject(Router);
  private menuOpen = false;
  private lastScrollY = 0;
  private sub!: Subscription;
  private scrollListener!: EventListener;

  ngOnInit(): void {
    this.sub = this.router.events.pipe(
      filter(e => e instanceof NavigationEnd)
    ).subscribe(() => this.closeMenu());
  }

  ngAfterViewInit(): void {
    gsap.set(this.mobileMenuRef.nativeElement, { yPercent: -100 });

    this.scrollListener = () => {
      const y = window.scrollY;
      const nav = this.navbarRef.nativeElement;
      if (y > 80) {
        nav.classList.add('scrolled');
        if (y > this.lastScrollY && y > 200) {
          nav.classList.add('hidden');
        } else {
          nav.classList.remove('hidden');
        }
      } else {
        nav.classList.remove('scrolled', 'hidden');
      }
      this.lastScrollY = y;
    };

    window.addEventListener('scroll', this.scrollListener);
  }

  toggleMenu(): void {
    this.menuOpen ? this.closeMenu() : this.openMenu();
  }

  openMenu(): void {
    this.menuOpen = true;
    document.body.classList.add('menu-open');
    gsap.to(this.mobileMenuRef.nativeElement, { yPercent: 0, duration: 0.7, ease: 'power4.inOut' });
    gsap.to(this.line1Ref.nativeElement, { rotate: 45, y: 6, duration: 0.4 });
    gsap.to(this.line2Ref.nativeElement, { rotate: -45, y: -6, duration: 0.4 });

    const links = this.mobileMenuRef.nativeElement.querySelectorAll('.navbar__mobile-link');
    gsap.from(links, {
      x: -40, opacity: 0, duration: 0.6,
      stagger: 0.1, delay: 0.3, ease: 'power3.out'
    });
  }

  closeMenu(): void {
    this.menuOpen = false;
    document.body.classList.remove('menu-open');
    gsap.to(this.mobileMenuRef.nativeElement, { yPercent: -100, duration: 0.6, ease: 'power4.inOut' });
    gsap.to(this.line1Ref.nativeElement, { rotate: 0, y: 0, duration: 0.4 });
    gsap.to(this.line2Ref.nativeElement, { rotate: 0, y: 0, duration: 0.4 });
  }

  toggleCart(): void {
    this.productService.toggleCart();
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
    window.removeEventListener('scroll', this.scrollListener);
  }
}
