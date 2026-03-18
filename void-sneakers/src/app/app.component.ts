import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { CursorComponent } from './components/cursor/cursor.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { CartComponent } from './components/cart/cart.component';
import { LoaderComponent } from './components/loader/loader.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    CommonModule,
    CursorComponent,
    NavbarComponent,
    CartComponent,
    LoaderComponent
  ],
  template: `
    <app-loader *ngIf="showLoader" (loadComplete)="onLoadComplete()"></app-loader>
    <div class="noise-overlay"></div>
    <app-cursor></app-cursor>
    <app-navbar></app-navbar>
    <main class="page-wrapper">
      <router-outlet></router-outlet>
    </main>
    <app-cart></app-cart>
  `
})
export class AppComponent implements OnInit {
  showLoader = true;

  ngOnInit(): void {}

  onLoadComplete(): void {
    this.showLoader = false;
  }
}
