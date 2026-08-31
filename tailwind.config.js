/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: ['class', '[data-theme="deep-field"]'],
  theme: {
    extend: {
      colors: {
        soul: {
          'bg-base': 'var(--soul-bg-base)',
          'bg-canvas': 'var(--soul-bg-canvas)',
          'bg-surface': 'var(--soul-bg-surface)',
          'bg-raised': 'var(--soul-bg-raised)',
          'bg-sunken': 'var(--soul-bg-sunken)',
          'bg-hover': 'var(--soul-bg-hover)',
          'bg-glass': 'var(--soul-bg-glass)',
          
          'fg-primary': 'var(--soul-fg-primary)',
          'fg-secondary': 'var(--soul-fg-secondary)',
          'fg-muted': 'var(--soul-fg-muted)',
          'fg-disabled': 'var(--soul-fg-disabled)',
          'fg-on-accent': 'var(--soul-fg-on-accent)',
          
          'line-subtle': 'var(--soul-line-subtle)',
          'line': 'var(--soul-line)',
          'line-strong': 'var(--soul-line-strong)',
          
          'action': 'var(--soul-action-bg)',
          'action-hover': 'var(--soul-action-bg-hover)',
          'action-active': 'var(--soul-action-bg-active)',
          'action-fg': 'var(--soul-action-fg)',
          
          'accent': 'var(--soul-accent)',
          'accent-quiet': 'var(--soul-accent-quiet)',
          'focus-ring': 'var(--soul-focus-ring)',
          
          'status-ok': 'var(--soul-status-ok)',
          'status-ok-bg': 'var(--soul-status-ok-bg)',
          'status-info': 'var(--soul-status-info)',
          'status-info-bg': 'var(--soul-status-info-bg)',
          'status-warn': 'var(--soul-status-warn)',
          'status-warn-bg': 'var(--soul-status-warn-bg)',
          'status-alert': 'var(--soul-status-alert)',
          'status-alert-bg': 'var(--soul-status-alert-bg)',
          'status-ai': 'var(--soul-status-ai)',
          'status-ai-bg': 'var(--soul-status-ai-bg)',
          'status-idle': 'var(--soul-status-idle)',
          'status-idle-bg': 'var(--soul-status-idle-bg)',
        }
      },
      fontFamily: {
        sans: ['var(--soul-font-ui)', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['var(--soul-font-mono)', 'IBM Plex Mono', 'monospace'],
        prose: ['var(--soul-font-prose)', 'Source Serif 4', 'Georgia', 'serif'],
      },
      fontSize: {
        'soul-2xs': 'var(--soul-text-2xs)',
        'soul-xs': 'var(--soul-text-xs)',
        'soul-sm': 'var(--soul-text-sm)',
        'soul-base': 'var(--soul-text-base)',
        'soul-md': 'var(--soul-text-md)',
        'soul-lg': 'var(--soul-text-lg)',
        'soul-xl': 'var(--soul-text-xl)',
        'soul-2xl': 'var(--soul-text-2xl)',
        'soul-3xl': 'var(--soul-text-3xl)',
        'soul-4xl': 'var(--soul-text-4xl)',
        'soul-5xl': 'var(--soul-text-5xl)',
      },
      spacing: {
        'soul-1': 'var(--soul-space-1)',
        'soul-2': 'var(--soul-space-2)',
        'soul-3': 'var(--soul-space-3)',
        'soul-4': 'var(--soul-space-4)',
        'soul-5': 'var(--soul-space-5)',
        'soul-6': 'var(--soul-space-6)',
        'soul-7': 'var(--soul-space-7)',
        'soul-8': 'var(--soul-space-8)',
        'soul-9': 'var(--soul-space-9)',
      },
      borderRadius: {
        'soul-xs': 'var(--soul-radius-xs)',
        'soul-sm': 'var(--soul-radius-sm)',
        'soul-md': 'var(--soul-radius-md)',
        'soul-lg': 'var(--soul-radius-lg)',
        'soul-xl': 'var(--soul-radius-xl)',
      },
      boxShadow: {
        'soul-e1': 'var(--soul-shadow-e1)',
        'soul-e2': 'var(--soul-shadow-e2)',
        'soul-e3': 'var(--soul-shadow-e3)',
        'soul-e4': 'var(--soul-shadow-e4)',
        'soul-e5': 'var(--soul-shadow-e5)',
      }
    },
  },
  plugins: [],
}
