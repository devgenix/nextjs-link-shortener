export const metadata = {
  title: 'Link Shortener',
  description: 'A simple link shortener built with Next.js App Router',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}