import { Component, inject, OnChanges, effect, ElementRef, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import gsap from 'gsap';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <!-- Backdrop -->
    <div class="cart-backdrop" #backdrop (click)="close()" [class.active]="isOpen"></div>

    <!-- Sidebar -->
    <aside class="cart-sidebar" #sidebar>
      <div class="cart-sidebar__noise"></div>

      <div class="cart-sidebar__header">
        <div>
          <p class="label-caps" style="color: var(--gold)">Your Selection</p>
          <h2 class="cart-sidebar__title">Cart</h2>
        </div>
        <button class="cart-sidebar__close" (click)="close()">
          <span></span><span></span>
        </button>
      </div>

      <div class="cart-sidebar__body">
        <ng-container *ngIf="productService.cart().length === 0">
          <div class="cart-empty">
            <p class="cart-empty__text">Your cart is empty.</p>
            <a routerLink="/products" class="btn-outline" style="margin-top:24px" (click)="close()">
              <div class="btn-fill"></div>
              <span>Explore Collection</span>
            </a>
          </div>
        </ng-container>

        <div class="cart-items" *ngIf="productService.cart().length > 0">
          <div class="cart-item" *ngFor="let item of productService.cart(); let i = index">
            <div class="cart-item__img">
              <img [src]="item.color.image" [alt]="item.product.name">
            </div>
            <div class="cart-item__info">
              <div class="cart-item__top">
                <div>
                  <p class="cart-item__name">{{ item.product.name }}</p>
                  <p class="cart-item__sub label-caps" style="color:var(--grey-text)">
                    {{ item.color.name }} · EU {{ item.size }}
                  </p>
                </div>
                <button class="cart-item__remove" (click)="remove(i)">✕</button>
              </div>
              <div class="cart-item__bottom">
                <div class="cart-item__qty">
                  <button (click)="updateQty(i, item.quantity - 1)">−</button>
                  <span>{{ item.quantity }}</span>
                  <button (click)="updateQty(i, item.quantity + 1)">+</button>
                </div>
                <p class="cart-item__price">
                  €{{ (item.product.price * item.quantity).toLocaleString() }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="cart-sidebar__footer" *ngIf="productService.cart().length > 0">
        <div class="cart-sidebar__total">
          <span class="label-caps">Total</span>
          <span class="cart-sidebar__total-price">€{{ productService.cartTotal.toLocaleString() }}</span>
        </div>
        <p class="cart-sidebar__note">Duties & taxes included. Free shipping on orders over €500.</p>
        <button class="btn-primary" style="width:100%; justify-content:center">
          <div class="btn-fill"></div>
          <span>Proceed to Checkout</span>
        </button>
      </div>
    </aside>
  `,
  styleUrls: ['./cart.component.scss']
})
export class CartComponent implements AfterViewInit {
  @ViewChild('sidebar') sidebarRef!: ElementRef<HTMLElement>;
  @ViewChild('backdrop') backdropRef!: ElementRef<HTMLElement>;

  productService = inject(ProductService);
  isOpen = false;

  constructor() {
    effect(() => {
      const open = this.productService.cartOpen();
      this.isOpen = open;
      if (this.sidebarRef) {
        if (open) {
          gsap.to(this.sidebarRef.nativeElement, {
            x: 0, duration: 0.65, ease: 'power4.inOut'
          });
        } else {
          gsap.to(this.sidebarRef.nativeElement, {
            x: '100%', duration: 0.55, ease: 'power4.inOut'
          });
        }
      }
    });
  }

  ngAfterViewInit(): void {
    gsap.set(this.sidebarRef.nativeElement, { x: '100%' });
  }

  close(): void {
    this.productService.cartOpen.set(false);
  }

  remove(index: number): void {
    this.productService.removeFromCart(index);
  }

  updateQty(index: number, qty: number): void {
    this.productService.updateQuantity(index, qty);
  }
}
