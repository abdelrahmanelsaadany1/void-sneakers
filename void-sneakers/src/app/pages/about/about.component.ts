import { Component, AfterViewInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.scss']
})
export class AboutComponent implements AfterViewInit, OnDestroy {

  chapters = [
    {
      num: '01',
      title: 'The Founding',
      year: '2019',
      body: 'VOID began not with a product, but with a question: what remains when everything unnecessary is removed? In a basement studio in Antwerp, a single craftsperson began removing — removing color, removing ornament, removing noise — until only the essential form remained.',
      img: 'https://images.unsplash.com/photo-1556906781-9a412961a28c?w=900&q=85'
    },
    {
      num: '02',
      title: 'The Philosophy',
      year: '2020',
      body: 'Luxury is not accumulation. The VOID philosophy is rooted in the Japanese concept of ma — the meaningful pause between notes. Every decision is a subtraction. Every detail that survives the editing process does so because it earns its place.',
      img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900&q=85'
    },
    {
      num: '03',
      title: 'The Craft',
      year: '2021',
      body: 'Each pair requires between 32 and 40 hours of work by a single artisan. We work exclusively with tanneries that have practiced their craft for over a century — not because heritage is a marketing tool, but because patience produces different leather.',
      img: 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=900&q=85'
    },
    {
      num: '04',
      title: 'The Now',
      year: '2024',
      body: 'SS2024 marks the completion of our first full collection cycle — six silhouettes, each a different answer to the same question. We remain a single atelier. We remain opinionated. We remain in the void.',
      img: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=900&q=85'
    }
  ];

  ngAfterViewInit(): void {
    setTimeout(() => this.initAnimations(), 100);
  }

  private initAnimations(): void {

    // Page title
    gsap.from('.about-hero__title .split-line span', {
      y: 100, opacity: 0, duration: 1.2,
      stagger: 0.1, ease: 'power4.out', delay: 0.2
    });

    // Parallax on hero background
    gsap.to('.about-hero__bg', {
      scrollTrigger: {
        trigger: '.about-hero',
        start: 'top top',
        end: 'bottom top',
        scrub: true
      },
      y: 150
    });

    // Chapter animations
    gsap.utils.toArray<HTMLElement>('.chapter').forEach((ch, i) => {
      const img = ch.querySelector('.chapter__img');
      const content = ch.querySelector('.chapter__content');

      gsap.from(img, {
        scrollTrigger: { trigger: ch, start: 'top 75%' },
        x: i % 2 === 0 ? -60 : 60,
        opacity: 0, duration: 1.2, ease: 'power3.out'
      });

      gsap.from(content, {
        scrollTrigger: { trigger: ch, start: 'top 75%' },
        x: i % 2 === 0 ? 60 : -60,
        opacity: 0, duration: 1.2, ease: 'power3.out', delay: 0.1
      });

      const imgEl = img?.querySelector('img');
      if (imgEl) {
        gsap.to(imgEl, {
          scrollTrigger: {
            trigger: ch,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true
          },
          y: 60
        });
      }

    }); // <-- closes chapters forEach

    // Values reveal
    gsap.utils.toArray<HTMLElement>('.value-item').forEach((el, i) => {
      gsap.from(el, {
        scrollTrigger: { trigger: el, start: 'top 85%' },
        y: 40, opacity: 0, duration: 0.7,
        delay: i * 0.1, ease: 'power3.out'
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

  } // <-- closes initAnimations

  ngOnDestroy(): void {
    ScrollTrigger.getAll().forEach(t => t.kill());
  }
}
