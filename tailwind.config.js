/** Tokens heredados del prototipo (mismos de tokens.dart de las apps Flutter). */
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#F4F5F7', surface: '#FFFFFF', subtle: '#F0F1F3',
        ink: { DEFAULT: '#010F1C', 2: '#0B1B2A' },
        sand: '#EDE9E0',
        text2: '#5B6470', muted: '#999999',
        line: 'rgba(1,15,28,0.08)', line2: 'rgba(1,15,28,0.16)',
        accent: { DEFAULT: '#3BB77E', hover: '#34A671', text: '#2E9A68', sub: '#E6F6EE' },
        warn: { DEFAULT: '#E29A2D', text: '#B9741A', sub: '#FBF1E2' },
        danger: { DEFAULT: '#E5484D', sub: '#FCE9EA' },
        info: { DEFAULT: '#3B82F6', sub: '#E8F0FE' },
        star: '#F5B301',
      },
      fontFamily: { sans: ['"PT Sans"', 'system-ui', '-apple-system', '"Segoe UI"', 'Roboto', 'sans-serif'] },
      borderRadius: { card: '16px', tile: '14px' },
      boxShadow: {
        panel: '0 1px 2px rgba(1,15,28,.04), 0 0 0 1px rgba(1,15,28,.08)',
        card: '0 6px 18px rgba(1,15,28,.06)',
        pop: '0 12px 32px rgba(1,15,28,.10)',
        modal: '0 30px 70px rgba(1,15,28,.3)',
      },
      transitionTimingFunction: { out: 'cubic-bezier(0.23,1,0.32,1)', drawer: 'cubic-bezier(0.32,0.72,0,1)' },
      keyframes: {
        fadein: { from: { opacity: 0, transform: 'translateY(6px)' } },
        grow: { from: { transform: 'scaleY(0)' } },
        growx: { from: { transform: 'scaleX(0)' } },
        newcard: { from: { opacity: 0, transform: 'translateY(-10px) scale(.97)' } },
        pop: { from: { opacity: 0, transform: 'translate(-50%,-48%) scale(.97)' }, to: { opacity: 1, transform: 'translate(-50%,-50%) scale(1)' } },
        drawer: { from: { transform: 'translateX(100%)' }, to: { transform: 'none' } },
        toast: { from: { opacity: 0, transform: 'translateY(16px)' }, to: { opacity: 1, transform: 'none' } },
        draw: { to: { 'stroke-dashoffset': 0 } },
      },
      animation: {
        fadein: 'fadein 220ms cubic-bezier(0.23,1,0.32,1) both',
        grow: 'grow 600ms cubic-bezier(0.23,1,0.32,1) both',
        growx: 'growx 700ms cubic-bezier(0.23,1,0.32,1) both',
        newcard: 'newcard 300ms cubic-bezier(0.23,1,0.32,1)',
        pop: 'pop 240ms cubic-bezier(0.23,1,0.32,1) both',
        drawer: 'drawer 340ms cubic-bezier(0.32,0.72,0,1) both',
        toast: 'toast 400ms cubic-bezier(0.23,1,0.32,1) both',
      },
    },
  },
  plugins: [],
};
