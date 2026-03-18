import { Component, OnInit, Output, EventEmitter, ElementRef, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import gsap from 'gsap';

@Component({
  selector: 'app-loader',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="loader" #loader>
      <div class="loader__noise"></div>
      <div class="loader__content">
        <div class="loader__brand" #brand>
          <span class="loader__v">V</span>
          <span class="loader__o">O</span>
          <span class="loader__i">I</span>
          <span class="loader__d">D</span>
        </div>
        <div class="loader__counter" #counter>000</div>
        <div class="loader__bar-wrap">
          <div class="loader__bar" #bar></div>
        </div>
        <div class="loader__tagline" #tagline>Where silence meets motion</div>
      </div>
      <div class="loader__panels">
        <div class="loader__panel loader__panel--top" #panelTop></div>
        <div class="loader__panel loader__panel--bottom" #panelBottom></div>
      </div>
    </div>
  `,
  styleUrls: ['./loader.component.scss']
})
export class LoaderComponent implements OnInit, AfterViewInit {
  @Output() loadComplete = new EventEmitter<void>();

  @ViewChild('loader') loaderRef!: ElementRef<HTMLElement>;
  @ViewChild('brand') brandRef!: ElementRef<HTMLElement>;
  @ViewChild('counter') counterRef!: ElementRef<HTMLElement>;
  @ViewChild('bar') barRef!: ElementRef<HTMLElement>;
  @ViewChild('tagline') taglineRef!: ElementRef<HTMLElement>;
  @ViewChild('panelTop') panelTopRef!: ElementRef<HTMLElement>;
  @ViewChild('panelBottom') panelBottomRef!: ElementRef<HTMLElement>;

  ngOnInit(): void {}

  ngAfterViewInit(): void {
    this.runIntro();
  }

  private runIntro(): void {
    const tl = gsap.timeline({ delay: 0.2 });
    const counter = this.counterRef.nativeElement;
    const bar = this.barRef.nativeElement;
    const letters = this.brandRef.nativeElement.querySelectorAll('span');
    const tagline = this.taglineRef.nativeElement;

    gsap.set(letters, { y: 100, opacity: 0 });
    gsap.set(tagline, { opacity: 0 });

    tl.to(letters, {
      y: 0, opacity: 1, duration: 0.9,
      stagger: 0.08, ease: 'power4.out'
    })
    .to(tagline, { opacity: 0.5, duration: 0.6 }, '-=0.4')
    .to(bar, {
      scaleX: 1, duration: 2.2,
      ease: 'power2.inOut',
      onUpdate: () => {
        const progress = Math.round(gsap.getProperty(bar, 'scaleX') as number * 100);
        counter.textContent = String(progress).padStart(3, '0');
      }
    }, '-=0.3')
    .to([letters, tagline], {
      y: -30, opacity: 0, duration: 0.6,
      stagger: 0.04, ease: 'power2.in'
    }, '+=0.2')
    .to(this.panelTopRef.nativeElement, {
      yPercent: -100, duration: 0.9, ease: 'power4.inOut'
    }, '-=0.2')
    .to(this.panelBottomRef.nativeElement, {
      yPercent: 100, duration: 0.9, ease: 'power4.inOut',
      onComplete: () => {
        document.body.classList.remove('is-loading');
        this.loaderRef.nativeElement.style.display = 'none';
        this.loadComplete.emit();
      }
    }, '<');
  }
}
