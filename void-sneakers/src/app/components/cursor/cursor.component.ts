import { Component, OnInit, OnDestroy, ElementRef, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import gsap from 'gsap';

@Component({
  selector: 'app-cursor',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="cursor-dot" #dot></div>
    <div class="cursor-ring" #ring></div>
  `,
  styleUrls: ['./cursor.component.scss']
})
export class CursorComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('dot') dotRef!: ElementRef<HTMLElement>;
  @ViewChild('ring') ringRef!: ElementRef<HTMLElement>;

  private mouse = { x: 0, y: 0 };
  private ringPos = { x: 0, y: 0 };
  private animFrameId!: number;
  private listeners: Array<{ el: EventTarget; event: string; fn: EventListener }> = [];

  ngAfterViewInit(): void {
    this.init();
  }

  ngOnInit(): void {}

  private init(): void {
    const dot = this.dotRef.nativeElement;
    const ring = this.ringRef.nativeElement;

    gsap.set([dot, ring], { xPercent: -50, yPercent: -50 });

    const onMove = (e: MouseEvent) => {
      this.mouse.x = e.clientX;
      this.mouse.y = e.clientY;
      gsap.to(dot, { x: e.clientX, y: e.clientY, duration: 0.1, ease: 'power2.out' });
    };

    const onEnterLink = () => {
      gsap.to(ring, { scale: 2.2, borderColor: 'var(--gold)', duration: 0.3, ease: 'power2.out' });
      gsap.to(dot, { scale: 0.4, duration: 0.3 });
    };

    const onLeaveLink = () => {
      gsap.to(ring, { scale: 1, borderColor: 'rgba(240,236,228,0.7)', duration: 0.4, ease: 'power2.out' });
      gsap.to(dot, { scale: 1, duration: 0.3 });
    };

    const onMouseDown = () => {
      gsap.to(ring, { scale: 0.85, duration: 0.15 });
      gsap.to(dot, { scale: 1.5, duration: 0.15 });
    };

    const onMouseUp = () => {
      gsap.to(ring, { scale: 1, duration: 0.25, ease: 'back.out(2)' });
      gsap.to(dot, { scale: 1, duration: 0.25 });
    };

    document.addEventListener('mousemove', onMove as EventListener);
    document.addEventListener('mousedown', onMouseDown);
    document.addEventListener('mouseup', onMouseUp);

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    const animate = () => {
      this.ringPos.x = lerp(this.ringPos.x, this.mouse.x, 0.12);
      this.ringPos.y = lerp(this.ringPos.y, this.mouse.y, 0.12);
      gsap.set(ring, { x: this.ringPos.x, y: this.ringPos.y });
      this.animFrameId = requestAnimationFrame(animate);
    };
    animate();

    const addHover = () => {
      document.querySelectorAll('a, button, [data-cursor="hover"]').forEach(el => {
        el.addEventListener('mouseenter', onEnterLink);
        el.addEventListener('mouseleave', onLeaveLink);
      });
    };

    addHover();

    const observer = new MutationObserver(addHover);
    observer.observe(document.body, { childList: true, subtree: true });

    this.listeners.push(
      { el: document, event: 'mousemove', fn: onMove as EventListener },
      { el: document, event: 'mousedown', fn: onMouseDown },
      { el: document, event: 'mouseup', fn: onMouseUp }
    );
  }

  ngOnDestroy(): void {
    cancelAnimationFrame(this.animFrameId);
    this.listeners.forEach(({ el, event, fn }) =>
      el.removeEventListener(event, fn)
    );
  }
}
