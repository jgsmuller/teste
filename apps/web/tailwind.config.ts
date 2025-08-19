import type { Config } from 'tailwindcss'
export default <Config>{
  content: ['./pages/**/*.{ts,tsx}','./components/**/*.{ts,tsx}','./app/**/*.{ts,tsx}'],
  theme: { extend: {
    colors: { brand: { 50:'#EEF2FF',100:'#E0E7FF',600:'#2563EB',700:'#1D4ED8' } }
  }},
  plugins: []
}
