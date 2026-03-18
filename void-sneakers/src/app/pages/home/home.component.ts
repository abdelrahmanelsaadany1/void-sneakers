import { Component, OnInit, AfterViewInit, OnDestroy, ElementRef, ViewChild, ViewChildren, QueryList } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { ProductService } from '../../services/product.service';

gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('heroSection') heroRef!: ElementRef;
  @ViewChild('heroTitle') heroTitleRef!: ElementRef;
  @ViewChild('heroImg') heroImgRef!: ElementRef;
  @ViewChild('heroScroll') heroScrollRef!: ElementRef;
  @ViewChildren('revealEl') revealEls!: QueryList<ElementRef>;

  featuredProducts: any[] = [];
  manifestoWords = 'We believe that silence is the highest form of luxury. That absence is presence. That a shoe should carry the weight of intention, not decoration. VOID is not a brand — it is a philosophy worn on the feet of those who understand that the most powerful statement is restraint.'.split(' ');

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.featuredProducts = this.productService.getFeatured().slice(0, 3);
  }

  ngAfterViewInit(): void {
    setTimeout(() => this.initAnimations(), 100);
  }

  private initAnimations(): void {
    // Hero entrance
    const tl = gsap.timeline({ delay: 0.2 });

    tl.from(this.heroTitleRef.nativeElement.querySelectorAll('.hero-line'), {
      y: 120, opacity: 0, duration: 1.2,
      stagger: 0.12, ease: 'power4.out'
    })
    .from('.hero__meta', {
      y: 30, opacity: 0, duration: 0.8, ease: 'power3.out'
    }, '-=0.6')
    .from('.hero__cta', {
      y: 20, opacity: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out'
    }, '-=0.5')
    .from(this.heroImgRef.nativeElement, {
      scale: 1.15, opacity: 0, duration: 1.4, ease: 'power3.out'
    }, '-=1.2')
    .from(this.heroScrollRef.nativeElement, {
      opacity: 0, duration: 0.6
    }, '-=0.3');

    // Marquee scroll trigger
    gsap.to('.marquee__inner', {
      xPercent: -50,
      ease: 'none',
      duration: 20,
      repeat: -1
    });

    // Featured product cards reveal
    gsap.utils.toArray<HTMLElement>('.feat-card').forEach((card, i) => {
      gsap.from(card, {
        scrollTrigger: { trigger: card, start: 'top 85%' },
        y: 80, opacity: 0, duration: 1,
        delay: i * 0.15, ease: 'power3.out'
      });
    });

    // Section title reveals
    gsap.utils.toArray<HTMLElement>('.section-reveal').forEach(el => {
      gsap.from(el, {
        scrollTrigger: { trigger: el, start: 'top 85%' },
        y: 60, opacity: 0, duration: 1, ease: 'power3.out'
      });
    });

    // Manifesto text reveal
    gsap.utils.toArray<HTMLElement>('.manifesto-word').forEach((word, i) => {
      gsap.from(word, {
        scrollTrigger: { trigger: word, start: 'top 90%' },
        opacity: 0, y: 20, duration: 0.6,
        delay: i * 0.03, ease: 'power2.out'
      });
    });

    // Parallax hero image
    gsap.to(this.heroImgRef.nativeElement, {
      scrollTrigger: {
        trigger: this.heroRef.nativeElement,
        start: 'top top',
        end: 'bottom top',
        scrub: true
      },
      y: 120, scale: 1.05
    });

    // Stats counter
    gsap.utils.toArray<HTMLElement>('.stat-number').forEach(el => {
      const target = parseInt(el.dataset['target'] || '0', 10);
      gsap.from({ val: 0 }, {
        scrollTrigger: { trigger: el, start: 'top 85%' },
        val: target,
        duration: 2,
        ease: 'power2.out',
        onUpdate: function() {
          el.textContent = Math.round((this as any)._targets[0].val).toString();
        }
      });
    });

    // Magnetic buttons
    document.querySelectorAll<HTMLElement>('.btn-magnetic').forEach(btn => {
      btn.addEventListener('mousemove', (e: MouseEvent) => {
        const rect = btn.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * 0.35;
        const y = (e.clientY - rect.top - rect.height / 2) * 0.35;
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
