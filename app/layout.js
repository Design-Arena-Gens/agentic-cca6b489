export const metadata = {
  title: "Customer Churn Prediction ? ML Model",
  description:
    "Auto-generated ML cover image: retention vs churn analytics, feature importance, and prediction.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          fontFamily:
            "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Helvetica Neue', Arial, 'Apple Color Emoji','Segoe UI Emoji'",
          color: "#e5e7eb",
          background:
            "radial-gradient(1200px 600px at 20% 0%, #0b1220 0%, #05070c 40%, #04060a 100%)",
        }}
      >
        {children}
      </body>
    </html>
  );
}

