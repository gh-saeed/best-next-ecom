import './globals.css'
import { Vazirmatn } from 'next/font/google'

const vazirmatn = Vazirmatn({ subsets: ['arabic', 'latin'] })

export const metadata = {
  title: 'My E-commerce Site',
  description: 'A modern e-commerce website',
}

export default function RootLayout({ children }) {
  return (
    <html lang="fa" dir="rtl">
      <body className={vazirmatn.className}>{children}</body>
    </html>
  )
}
