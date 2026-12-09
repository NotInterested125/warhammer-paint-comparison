import "./workshop.css";

const title = "Pigment & Ruin | Warhammer Paint Comparison and Recipes";
const description = "Compare Traditional Warhammer and Tone Pro digital swatches and find miniature painting recipes by faction, model, or finished color.";

export const metadata = {
  title,
  description,
  applicationName: "Pigment & Ruin",
  openGraph: { title, description, siteName: "Pigment & Ruin" },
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
