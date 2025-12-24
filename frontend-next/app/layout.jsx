import './globals.css'

export const metadata = {
  title: 'GrocerEase - Online Grocery Store',
  description: 'Buy fresh groceries online with GrocerEase',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
