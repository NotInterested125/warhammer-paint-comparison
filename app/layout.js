import "./globals.css";

export const metadata = {
  title: "Paint Bench | Warhammer Paint Comparison",
  description: "Compare Traditional Warhammer and Tone Pro paints in either direction using approximate digital swatches from Paintdex.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        {children}
        <footer className="site-footer">
          Made for MIS325.
        </footer>
      </body>
    </html>
  );
}
