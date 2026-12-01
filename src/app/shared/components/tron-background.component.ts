import {
  Component,
  ElementRef,
  ViewChild,
  AfterViewInit,
  OnDestroy,
  NgZone,
  PLATFORM_ID,
  inject
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

interface CircuitPulse {
  points: Array<{ x: number; y: number }>;
  totalLen: number;
  segmentLens: number[];
  progress: number;
  speed: number;
  color: 'cyan' | 'emerald';
  width: number;
}

interface LightParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  color: 'cyan' | 'emerald';
}

@Component({
  selector: 'app-tron-background',
  standalone: true,
  template: `
    <div class="tron-bg-layer" aria-hidden="true">
      <div class="tron-radial-glow tron-radial-glow--top"></div>
      <div class="tron-radial-glow tron-radial-glow--lower"></div>
      <div class="tron-perspective-grid"></div>
      <canvas #tronCanvas class="tron-canvas"></canvas>
      <div class="tron-vignette"></div>
    </div>
  `,
  styles: [`
    .tron-bg-layer {
      position: fixed;
      inset: 0;
      z-index: -1;
      pointer-events: none;
      overflow: hidden;
      background:
        radial-gradient(ellipse 80% 55% at 50% -10%, rgba(6, 182, 212, 0.11), transparent 65%),
        radial-gradient(ellipse 65% 50% at 85% 35%, rgba(16, 185, 129, 0.065), transparent 65%),
        linear-gradient(180deg, #000101 0%, #02060f 45%, #010409 80%, #000101 100%);
    }

    .tron-radial-glow {
      position: absolute;
      border-radius: 50%;
      pointer-events: none;
      will-change: transform, opacity;
    }

    .tron-radial-glow--top {
      width: min(820px, 95vw);
      height: 460px;
      top: -180px;
      left: 50%;
      transform: translateX(-50%);
      background: radial-gradient(circle, rgba(34, 211, 238, 0.13) 0%, rgba(16, 185, 129, 0.05) 42%, transparent 72%);
      filter: blur(55px);
      animation: tronWavePulse 11s ease-in-out infinite alternate;
    }

    .tron-radial-glow--lower {
      width: min(740px, 90vw);
      height: 420px;
      bottom: -140px;
      right: -10%;
      background: radial-gradient(circle, rgba(16, 185, 129, 0.10) 0%, rgba(6, 182, 212, 0.05) 45%, transparent 72%);
      filter: blur(60px);
      animation: tronWavePulse 14s ease-in-out infinite alternate-reverse;
    }

    .tron-perspective-grid {
      position: absolute;
      inset: 0;
      background-image:
        linear-gradient(to right, rgba(6, 182, 212, 0.045) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(16, 185, 129, 0.04) 1px, transparent 1px);
      background-size: 64px 64px;
      mask-image: radial-gradient(ellipse 85% 75% at 50% 35%, rgba(0, 0, 0, 0.9) 20%, rgba(0, 0, 0, 0.25) 75%, transparent 100%);
      -webkit-mask-image: radial-gradient(ellipse 85% 75% at 50% 35%, rgba(0, 0, 0, 0.9) 20%, rgba(0, 0, 0, 0.25) 75%, transparent 100%);
    }

    .tron-canvas {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      display: block;
    }

    .tron-vignette {
      position: absolute;
      inset: 0;
      background:
        linear-gradient(180deg, rgba(0, 1, 1, 0.35) 0%, transparent 18%, transparent 82%, rgba(0, 1, 1, 0.72) 100%),
        radial-gradient(circle at 50% 50%, transparent 55%, rgba(0, 1, 1, 0.6) 100%);
    }

    @keyframes tronWavePulse {
      0% { opacity: 0.65; transform: translateX(-50%) scale(0.96); }
      100% { opacity: 1; transform: translateX(-50%) scale(1.06); }
    }

    .tron-radial-glow--lower {
      animation-name: tronLowerPulse;
    }

    @keyframes tronLowerPulse {
      0% { opacity: 0.55; transform: scale(0.95); }
      100% { opacity: 0.95; transform: scale(1.08); }
    }

    @media (prefers-reduced-motion: reduce) {
      .tron-radial-glow--top,
      .tron-radial-glow--lower {
        animation: none;
      }
    }
  `]
})
export class TronBackgroundComponent implements AfterViewInit, OnDestroy {
  @ViewChild('tronCanvas', { static: true }) canvasRef!: ElementRef<HTMLCanvasElement>;

  private ngZone = inject(NgZone);
  private platformId = inject(PLATFORM_ID);

  private ctx: CanvasRenderingContext2D | null = null;
  private rafId: number | null = null;
  private pulses: CircuitPulse[] = [];
  private particles: LightParticle[] = [];
  private width = 0;
  private height = 0;
  private gridStep = 64;
  private waveOffset = 0;
  private lastTime = 0;
  private reducedMotion = false;
  private resizeTimer: ReturnType<typeof setTimeout> | null = null;

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const canvas = this.canvasRef.nativeElement;
    this.ctx = canvas.getContext('2d');
    if (!this.ctx) return;

    this.ngZone.runOutsideAngular(() => {
      this.setupScene();
      window.addEventListener('resize', this.onResize, { passive: true });
      document.addEventListener('visibilitychange', this.onVisibilityChange);

      if (this.reducedMotion) {
        this.drawStaticFrame();
      } else {
        this.lastTime = performance.now();
        this.rafId = requestAnimationFrame(this.animate);
      }
    });
  }

  private setupScene(): void {
    const canvas = this.canvasRef.nativeElement;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    canvas.width = Math.floor(this.width * dpr);
    canvas.height = Math.floor(this.height * dpr);
    if (this.ctx) {
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    this.gridStep = this.width < 640 ? 48 : 64;
    const isMobile = this.width < 768;
    const pulseCount = isMobile ? 10 : 18;
    const particleCount = isMobile ? 16 : 28;

    this.pulses = Array.from({ length: pulseCount }, () => this.createCircuitPulse(true));
    this.particles = Array.from({ length: particleCount }, () => this.createParticle());
  }

  private snap(val: number): number {
    return Math.round(val / this.gridStep) * this.gridStep;
  }

  private createCircuitPulse(randomProgress = false): CircuitPulse {
    const cols = Math.max(4, Math.ceil(this.width / this.gridStep));
    const rows = Math.max(4, Math.ceil(this.height / this.gridStep));

    let x = Math.floor(Math.random() * cols) * this.gridStep;
    let y = Math.floor(Math.random() * rows) * this.gridStep;
    const points: Array<{ x: number; y: number }> = [{ x, y }];

    const turns = 3 + Math.floor(Math.random() * 3);
    let horizontal = Math.random() > 0.5;

    for (let i = 0; i < turns; i++) {
      const segCells = 2 + Math.floor(Math.random() * 5);
      const dir = Math.random() > 0.5 ? 1 : -1;
      if (horizontal) {
        x = Math.max(0, Math.min(this.snap(this.width), x + dir * segCells * this.gridStep));
      } else {
        y = Math.max(0, Math.min(this.snap(this.height), y + dir * segCells * this.gridStep));
      }
      points.push({ x, y });
      horizontal = !horizontal;
    }

    const segmentLens: number[] = [];
    let totalLen = 0;
    for (let i = 0; i < points.length - 1; i++) {
      const len = Math.abs(points[i + 1].x - points[i].x) + Math.abs(points[i + 1].y - points[i].y);
      segmentLens.push(len);
      totalLen += len;
    }

    return {
      points,
      totalLen: Math.max(totalLen, 1),
      segmentLens,
      progress: randomProgress ? Math.random() : 0,
      speed: 75 + Math.random() * 85,
      color: Math.random() > 0.45 ? 'cyan' : 'emerald',
      width: Math.random() > 0.6 ? 1.6 : 1.15
    };
  }

  private createParticle(): LightParticle {
    return {
      x: Math.random() * this.width,
      y: Math.random() * this.height,
      vx: (Math.random() - 0.5) * 14,
      vy: -8 - Math.random() * 14,
      radius: 0.9 + Math.random() * 1.4,
      alpha: 0.15 + Math.random() * 0.35,
      color: Math.random() > 0.45 ? 'cyan' : 'emerald'
    };
  }

  private pointOnPath(pulse: CircuitPulse, dist: number): { x: number; y: number } {
    let remaining = Math.max(0, Math.min(pulse.totalLen, dist));
    for (let i = 0; i < pulse.segmentLens.length; i++) {
      const segLen = pulse.segmentLens[i];
      if (remaining <= segLen || i === pulse.segmentLens.length - 1) {
        const p1 = pulse.points[i];
        const p2 = pulse.points[i + 1];
        const ratio = segLen === 0 ? 0 : remaining / segLen;
        return {
          x: p1.x + (p2.x - p1.x) * ratio,
          y: p1.y + (p2.y - p1.y) * ratio
        };
      }
      remaining -= segLen;
    }
    return pulse.points[0];
  }

  private drawStaticFrame(): void {
    if (!this.ctx) return;
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.width, this.height);

    for (const p of this.pulses) {
      this.drawCircuitTrack(ctx, p, 0.12);
    }
    for (const pt of this.particles) {
      ctx.fillStyle = pt.color === 'cyan'
        ? `rgba(34, 211, 238, ${pt.alpha})`
        : `rgba(16, 185, 129, ${pt.alpha})`;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, pt.radius, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  private drawCircuitTrack(ctx: CanvasRenderingContext2D, pulse: CircuitPulse, opacity: number): void {
    ctx.strokeStyle = pulse.color === 'cyan'
      ? `rgba(6, 182, 212, ${opacity})`
      : `rgba(16, 185, 129, ${opacity})`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(pulse.points[0].x, pulse.points[0].y);
    for (let i = 1; i < pulse.points.length; i++) {
      ctx.lineTo(pulse.points[i].x, pulse.points[i].y);
    }
    ctx.stroke();

    // Subtle node junctions
    ctx.fillStyle = pulse.color === 'cyan'
      ? `rgba(34, 211, 238, ${opacity * 1.6})`
      : `rgba(52, 211, 153, ${opacity * 1.6})`;
    for (const pt of pulse.points) {
      ctx.fillRect(pt.x - 1.2, pt.y - 1.2, 2.4, 2.4);
    }
  }

  private animate = (now: number): void => {
    if (!this.ctx || document.hidden) return;

    const dt = Math.min((now - this.lastTime) / 1000, 0.05);
    this.lastTime = now;
    const ctx = this.ctx;

    ctx.clearRect(0, 0, this.width, this.height);

    // Subtle drifting Tron horizontal energy wave band
    this.waveOffset = (this.waveOffset + dt * 55) % (this.height + 280);
    const waveY = this.waveOffset - 140;
    const waveGrad = ctx.createLinearGradient(0, waveY - 90, 0, waveY + 90);
    waveGrad.addColorStop(0, 'rgba(6, 182, 212, 0)');
    waveGrad.addColorStop(0.5, 'rgba(6, 182, 212, 0.045)');
    waveGrad.addColorStop(1, 'rgba(16, 185, 129, 0)');
    ctx.fillStyle = waveGrad;
    ctx.fillRect(0, waveY - 90, this.width, 180);

    // Draw circuit bus lines and moving glowing pulses
    for (let i = 0; i < this.pulses.length; i++) {
      const pulse = this.pulses[i];
      this.drawCircuitTrack(ctx, pulse, 0.09);

      pulse.progress += (pulse.speed * dt) / pulse.totalLen;
      if (pulse.progress > 1.18) {
        this.pulses[i] = this.createCircuitPulse(false);
        continue;
      }

      const headDist = pulse.progress * pulse.totalLen;
      const tailLen = Math.min(110, pulse.totalLen * 0.35);
      const tailDist = headDist - tailLen;

      const head = this.pointOnPath(pulse, headDist);
      const tail = this.pointOnPath(pulse, Math.max(0, tailDist));

      const grad = ctx.createLinearGradient(tail.x, tail.y, head.x, head.y);
      if (pulse.color === 'cyan') {
        grad.addColorStop(0, 'rgba(6, 182, 212, 0)');
        grad.addColorStop(0.65, 'rgba(6, 182, 212, 0.45)');
        grad.addColorStop(1, 'rgba(103, 232, 249, 0.92)');
      } else {
        grad.addColorStop(0, 'rgba(16, 185, 129, 0)');
        grad.addColorStop(0.65, 'rgba(16, 185, 129, 0.45)');
        grad.addColorStop(1, 'rgba(110, 231, 183, 0.92)');
      }

      ctx.strokeStyle = grad;
      ctx.lineWidth = pulse.width;
      ctx.beginPath();
      const steps = 6;
      for (let s = 0; s <= steps; s++) {
        const d = Math.max(0, tailDist) + ((Math.min(pulse.totalLen, headDist) - Math.max(0, tailDist)) * s) / steps;
        const p = this.pointOnPath(pulse, d);
        if (s === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      }
      ctx.stroke();

      if (pulse.progress <= 1) {
        ctx.fillStyle = pulse.color === 'cyan' ? 'rgba(165, 243, 252, 0.9)' : 'rgba(167, 243, 208, 0.9)';
        ctx.beginPath();
        ctx.arc(head.x, head.y, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Subtle rising ambient light particles
    for (const pt of this.particles) {
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
      if (pt.y < -10) {
        pt.y = this.height + 10;
        pt.x = Math.random() * this.width;
      }
      if (pt.x < -10) pt.x = this.width + 10;
      if (pt.x > this.width + 10) pt.x = -10;

      ctx.fillStyle = pt.color === 'cyan'
        ? `rgba(34, 211, 238, ${pt.alpha})`
        : `rgba(52, 211, 153, ${pt.alpha})`;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, pt.radius, 0, Math.PI * 2);
      ctx.fill();
    }

    this.rafId = requestAnimationFrame(this.animate);
  };

  private onResize = (): void => {
    if (this.resizeTimer) clearTimeout(this.resizeTimer);
    this.resizeTimer = setTimeout(() => {
      this.setupScene();
      if (this.reducedMotion) {
        this.drawStaticFrame();
      }
    }, 180);
  };

  private onVisibilityChange = (): void => {
    if (this.reducedMotion) return;
    if (document.hidden && this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    } else if (!document.hidden && this.rafId === null) {
      this.lastTime = performance.now();
      this.rafId = requestAnimationFrame(this.animate);
    }
  };

  ngOnDestroy(): void {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
    }
    if (this.resizeTimer) {
      clearTimeout(this.resizeTimer);
    }
    if (isPlatformBrowser(this.platformId)) {
      window.removeEventListener('resize', this.onResize);
      document.removeEventListener('visibilitychange', this.onVisibilityChange);
    }
  }
}
