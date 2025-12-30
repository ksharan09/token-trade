import type { Metadata } from "next"
import "../styles/style.css"

export const metadata: Metadata = {
  title: "Token Track Live testing",
  description: "Live crypto token price tracker with real-time updates",
  

}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-gray-900 text-gray-100">{children}</body>
    </html>
  )
}