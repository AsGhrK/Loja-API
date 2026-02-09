import "./globals.css"
import Header from "../components/Header"
import { ProductProvider } from "../context/ProductContext"

export const metadata = {
  title: 'Loja API',
  description: 'Loja online com produtos da Fake Store API',
  icons: {
    icon: "/icon.svg"
  }
}

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>
        <ProductProvider>
          <Header />
          {children}
        </ProductProvider>
      </body>
    </html>
  )
}