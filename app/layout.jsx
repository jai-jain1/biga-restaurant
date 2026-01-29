import './globals.css';

export const metadata = {
  title: 'BIGA Kalyan - Vibes, Pizza & Good Times! 🍕',
  description: 'The coolest Italian spot in Kalyan! Wood-fired pizzas, fresh pasta, and crazy vibes. Come for the food, stay for the energy!',
  keywords: 'BIGA Kalyan, pizza Kalyan, Italian restaurant, casual dining, wood fired pizza, pasta',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}