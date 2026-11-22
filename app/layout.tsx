import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'IKI & GAI — Where Heritage Meets Indulgence',
  description: 'Discover the soul of Northeast India through thoughtfully crafted cuisine, exceptional beverages and an atmosphere designed for unforgettable moments. A luxury café and restaurant experience.',
  keywords: 'IKI GAI, luxury café, premium restaurant, Northeastern Indian cuisine, Northeast India food, fine dining, premium beverages, restaurant reservations, luxury dining',
  openGraph: {
    title: 'IKI & GAI — Where Heritage Meets Indulgence',
    description: 'A contemporary luxury dining destination that brings together the richness of traditional Northeastern Indian cuisine and the sophistication of modern café culture.',
    type: 'website',
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'IKI & GAI — Where Heritage Meets Indulgence',
    description: 'Discover the soul of Northeast India through thoughtfully crafted cuisine and exceptional beverages.',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400;1,600&family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&family=Playfair+Display:ital,wght@0,400..900;1,400..900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-ivory text-espresso antialiased">{children}</body>
    </html>
  )
}
