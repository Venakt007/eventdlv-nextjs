import './globals.css'
import { Providers } from '../store/providers'
import { Toaster } from 'sonner'

export const metadata = {
  title: 'EventDTL',
  description: 'Book Events',
}

export default function RootLayout({ children }) {
  return (
    <html lang='en'>
      <body>
        <Providers>{children}</Providers>
        <Toaster />
      </body>
    </html>
  )
}
