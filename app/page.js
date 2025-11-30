export default function Home() {
  const coverUrl = "/cover";
  return (
    <main
      style={{
        maxWidth: 960,
        margin: "48px auto",
        padding: "0 24px",
      }}
    >
      <h1 style={{ fontSize: 32, margin: "0 0 16px", color: "#f9fafb" }}>
        Customer Churn Prediction ? ML Model
      </h1>
      <p style={{ color: "#94a3b8", marginBottom: 24 }}>
        Generated cover image preview. Right-click to save, or open the direct
        image URL.
      </p>
      <a
        href={coverUrl}
        style={{
          display: "inline-block",
          marginBottom: 16,
          color: "#93c5fd",
          textDecoration: "none",
        }}
      >
        Open high-resolution image ?
      </a>
      <div
        style={{
          border: "1px solid #111827",
          borderRadius: 12,
          overflow: "hidden",
          boxShadow: "0 10px 40px rgba(0,0,0,0.45)",
        }}
      >
        <img
          src={coverUrl}
          alt="Customer Churn Prediction ? ML Model cover"
          style={{ display: "block", width: "100%", height: "auto" }}
        />
      </div>
    </main>
  );
}

