import type { Metadata } from 'next'
// import { Inter } from "next/font/google";
import './globals.css'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'

// const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'Updraft Edtech Group',
  description: 'Updraft EdTech Group provides financial and intellectual capital to promising PreK-12 education and EdTech companies. Our experienced team partners with innovative ventures to drive growth and meaningful impact in the education sector.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="h-full text-base antialiased">
      <body className="flex min-h-full flex-col">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  )
}
