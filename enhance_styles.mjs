import fs from 'fs';

let css = fs.readFileSync('src/styles.css', 'utf8');

// Update font families in theme layer
css = css.replace(
  /--font-display:"Anton", system-ui, sans-serif/g,
  '--font-display:"Plus Jakarta Sans", system-ui, -apple-system, sans-serif'
);
css = css.replace(
  /--font-body:"Manrope", system-ui, sans-serif/g,
  '--font-body:"Inter", system-ui, -apple-system, sans-serif'
);
css = css.replace(
  /--font-marker:"Caveat", cursive/g,
  '--font-marker:"Plus Jakarta Sans", system-ui, sans-serif'
);

// Append modern styles and utilities
const modernExtensions = `

/* ================= MODERN TECH DESIGN EXTENSIONS ================= */

/* Ambient background dot grid pattern */
.bg-grid-pattern {
  background-color: #070A12;
  background-image: radial-gradient(rgba(56, 189, 248, 0.08) 1px, transparent 1px);
  background-size: 28px 28px;
}

/* Ambient glow mesh spots */
.glow-spot-cyan {
  position: absolute;
  width: 500px;
  height: 500px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(56, 189, 248, 0.15) 0%, rgba(56, 189, 248, 0) 70%);
  filter: blur(60px);
  pointer-events: none;
}

.glow-spot-indigo {
  position: absolute;
  width: 600px;
  height: 600px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(99, 102, 241, 0.12) 0%, rgba(99, 102, 241, 0) 70%);
  filter: blur(80px);
  pointer-events: none;
}

/* Gradient texts */
.text-gradient-title {
  background: linear-gradient(135deg, #FFFFFF 20%, #E2E8F0 60%, #38BDF8 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.text-gradient-cyan {
  background: linear-gradient(135deg, #38BDF8 0%, #60A5FA 50%, #A78BFA 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.text-gradient-emerald {
  background: linear-gradient(135deg, #34D399 0%, #38BDF8 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

/* Modern Glassmorphic Cards */
.glass-panel {
  background: rgba(15, 23, 42, 0.65);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow: 0 10px 30px -10px rgba(0, 0, 0, 0.5);
  border-radius: 1rem;
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

.glass-panel:hover {
  border-color: rgba(56, 189, 248, 0.35);
  box-shadow: 0 20px 40px -15px rgba(56, 189, 248, 0.15), 0 0 0 1px rgba(56, 189, 248, 0.2);
  transform: translateY(-3px);
}

.glass-pill {
  background: rgba(30, 41, 59, 0.6);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  transition: all 0.2s ease;
}

.glass-pill:hover {
  background: rgba(56, 189, 248, 0.15);
  border-color: rgba(56, 189, 248, 0.4);
  color: #38BDF8;
  transform: translateY(-1px);
}

/* Modern Buttons */
.btn-gradient {
  background: linear-gradient(135deg, #0284C7 0%, #2563EB 50%, #4F46E5 100%);
  color: #FFFFFF !important;
  box-shadow: 0 4px 20px -2px rgba(37, 99, 235, 0.5);
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

.btn-gradient:hover {
  box-shadow: 0 8px 30px -2px rgba(56, 189, 248, 0.65);
  transform: translateY(-2px) scale(1.02);
}

.btn-glass {
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(10px);
  color: #F8FAFC !important;
  transition: all 0.3s ease;
}

.btn-glass:hover {
  background: rgba(255, 255, 255, 0.09);
  border-color: rgba(56, 189, 248, 0.5);
  color: #38BDF8 !important;
  box-shadow: 0 4px 20px -2px rgba(56, 189, 248, 0.2);
  transform: translateY(-2px);
}

/* Animations */
@keyframes floatSlow {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-8px);
  }
}

.animate-float-slow {
  animation: floatSlow 6s ease-in-out infinite;
}

@keyframes pulseGlow {
  0%, 100% {
    opacity: 1;
    transform: scale(1);
  }
  50% {
    opacity: 0.6;
    transform: scale(1.15);
  }
}

.animate-pulse-glow {
  animation: pulseGlow 2.5s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

/* Scroll reveal helper */
.reveal {
  opacity: 0;
  transform: translateY(30px);
  transition: opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
  transition-delay: var(--reveal-delay, 0s);
}

.reveal.is-visible {
  opacity: 1;
  transform: translateY(0);
}

/* Case study dialog styling */
.case-dialog {
  background: transparent;
  border: 0;
  width: 100vw;
  max-width: 100vw;
  height: 100dvh;
  max-height: 100dvh;
  margin: 0;
  padding: 0;
}

.case-dialog::backdrop {
  background: rgba(7, 10, 18, 0.85);
  backdrop-filter: blur(12px);
}

.case-dialog[open] {
  animation: modalFadeIn 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes modalFadeIn {
  from {
    opacity: 0;
    transform: scale(0.96) translateY(12px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

/* Custom scrollbars */
::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-track {
  background: #070A12;
}

::-webkit-scrollbar-thumb {
  background: #1E293B;
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: #334155;
}
`;

css += modernExtensions;
fs.writeFileSync('src/styles.css', css, 'utf8');
console.log('Appended modern tech design extensions to src/styles.css');
