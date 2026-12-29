import '@fontsource-variable/inter'
import Shell from '../src/components/Shell.jsx'
import './globals.css'

export const metadata = {
  title: 'Brand Kicks | Launch a consumer brand people choose',
  description: 'Strategy, identity, packaging and Shopify. Your agency partner at every step.',
  icons: { icon: '/logo.png' },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Shell>{children}</Shell>
      </body>
    </html>
  )
}
