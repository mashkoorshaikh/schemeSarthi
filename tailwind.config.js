/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // DESIGN.md Core Palette (Clay Design System)
        canvas: '#FFFAF0',          // Warm Cream Canvas
        'surface-soft': '#FAF5E8',   // Warm Ivory Soft
        'surface-card': '#F5F0E0',   // Warm Card Background
        'surface-strong': '#EBE6D6', // Strong Warm Surface
        'surface-dark': '#0A1A1A',   // Deep Dark Surface
        'surface-dark-elevated': '#1A2A2A',
        
        // Solid, clearly visible borders (eliminating faint borders)
        hairline: {
          DEFAULT: '#DED5C2',
          soft: '#EAE3D2',
          dark: '#B8AD96',
        },

        // High-Contrast Text Tokens (100% Readable, Anti-Light-Visibility)
        ink: '#0A0A0A',              // Headlines & Primary Text
        body: {
          DEFAULT: '#1E293B',        // High-contrast slate-800 for crisp body text
          strong: '#0A0A0A',
        },
        muted: {
          DEFAULT: '#334155',        // Slate-700 (Very clearly visible, never washed out!)
          soft: '#475569',           // Slate-600
        },

        // Primary Brand Colors from DESIGN.md
        primary: {
          DEFAULT: '#0A0A0A',
          active: '#1F1F1F',
          disabled: '#E5E5E5',
        },

        // Saturated Single-Color Feature Card Palette from DESIGN.md
        'brand-pink': '#FF4D8B',     // Hot Pink (Outbound / Women & Child)
        'brand-teal': '#1A3A3A',     // Deep Teal (Civic Trust / Employment / Enterprise)
        'brand-lavender': '#B8A4ED', // Vivid Lavender (Education / AI Guidance)
        'brand-peach': '#FFB084',    // Warm Peach (Healthcare / Housing)
        'brand-ochre': '#E8B94A',    // Golden Ochre (Agriculture / Karnataka Guarantee)
        'brand-mint': '#A4D4C5',     // Mint (Housing / Environment)
        'brand-coral': '#FF6B5A',    // Vibrant Coral / Saffron (Social Welfare)

        // Civic Government Palette
        navy: {
          900: '#0F294A',            // Deep Civic Navy
          950: '#08172B',
        },
        saffron: {
          500: '#F97316',
          600: '#EA580C',
        },

        // Semantic
        success: '#16A34A',
        warning: '#F59E0B',
        error: '#EF4444',
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        kannada: ['"Noto Sans Kannada"', 'Inter', 'sans-serif'],
      },
      borderRadius: {
        xs: '6px',
        sm: '8px',
        md: '12px',
        lg: '16px',
        xl: '24px',
        pill: '9999px',
        full: '9999px',
      },
      spacing: {
        section: '96px',
      },
      boxShadow: {
        'card': '0 2px 8px -2px rgba(26, 58, 58, 0.08), 0 1px 4px -1px rgba(26, 58, 58, 0.04)',
        'card-hover': '0 8px 24px -4px rgba(26, 58, 58, 0.12), 0 4px 8px -2px rgba(26, 58, 58, 0.06)',
      }
    },
  },
  plugins: [],
}
