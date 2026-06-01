/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        surface: '#fcf9f4',
        'surface-container': '#f0ede9',
        'surface-container-low': '#f6f3ee',
        'surface-variant': '#e5e2dd',
        primary: '#371608',
        'primary-container': '#512b1b',
        secondary: '#705a45',
        'secondary-container': '#fcddc1',
        tertiary: '#3c1400',
        'tertiary-container': '#5e2300',
        'tertiary-fixed': '#ffdbcc',
        'cream-latte': '#E8D8B6',
        'warm-sand': '#CEB298',
        'toasted-tan': '#C8BA9F',
        'espresso-deep': '#11100F',
        'paper-white': '#FFFFFF',
        'on-surface': '#1c1c19',
        'on-surface-variant': '#51443f',
        'on-background': '#1c1c19',
        background: '#fcf9f4',
        outline: '#84746e',
        'outline-variant': '#d6c2bc',
      },
      fontFamily: {
        display: ['"EB Garamond"', 'serif'],
        body: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      fontSize: {
        'display-lg': ['64px', { lineHeight: '72px', letterSpacing: '-0.02em', fontWeight: '500' }],
        'headline-lg': ['48px', { lineHeight: '56px', fontWeight: '500' }],
        'headline-md': ['32px', { lineHeight: '40px', fontWeight: '500' }],
        'headline-mobile': ['32px', { lineHeight: '40px', fontWeight: '500' }],
        'body-lg': ['18px', { lineHeight: '28px' }],
        'body-md': ['16px', { lineHeight: '24px' }],
        'label-sm': ['14px', { lineHeight: '20px', letterSpacing: '0.05em', fontWeight: '600' }],
      },
      spacing: {
        gutter: '24px',
        'section-gap': '120px',
        'margin-mobile': '16px',
      },
      maxWidth: {
        container: '1280px',
      },
      borderRadius: {
        xl: '0.75rem',
      },
      boxShadow: {
        warm: '0 20px 40px -15px rgba(55, 22, 8, 0.08)',
      },
    },
  },
  plugins: [],
}
