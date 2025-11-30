import { ImageResponse } from "next/og";

export const runtime = "edge";

function Bar({ width = 100, height = 12, color = "#60a5fa", opacity = 1 }) {
  return (
    <div
      style={{
        width,
        height,
        backgroundColor: color,
        opacity,
        borderRadius: 999,
      }}
    />
  );
}

function Stat({ label, value, accent = "#60a5fa" }) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 4,
        minWidth: 120,
      }}
    >
      <div style={{ color: "#94a3b8", fontSize: 16 }}>{label}</div>
      <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
        <div style={{ fontSize: 28, color: "#e5e7eb", fontWeight: 700 }}>
          {value}
        </div>
        <div
          style={{
            width: 10,
            height: 10,
            background: accent,
            borderRadius: 999,
          }}
        />
      </div>
    </div>
  );
}

export async function GET() {
  // Try to load an Inter semi-bold for title; fall back gracefully if fetch fails
  let interSemiBold = undefined;
  try {
    const fontRes = await fetch(
      "https://rsms.me/inter/font-files/Inter-SemiBold.woff2"
    );
    if (fontRes.ok) {
      interSemiBold = await fontRes.arrayBuffer();
    }
  } catch {}

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background:
            "linear-gradient(135deg, #0b1020 0%, #0a0f1a 35%, #060b12 60%, #05070d 100%)",
          color: "#e5e7eb",
          padding: 48,
        }}
      >
        {/* Title */}
        <div
          style={{
            fontSize: 48,
            fontWeight: 700,
            letterSpacing: -0.5,
            color: "#f8fafc",
            textShadow: "0 6px 28px rgba(0,0,0,0.45)",
          }}
        >
          Customer Churn Prediction ? ML Model
        </div>

        {/* Subtitle glow line */}
        <div
          style={{
            marginTop: 10,
            width: 520,
            height: 4,
            background:
              "linear-gradient(90deg, rgba(99,102,241,0.9), rgba(59,130,246,0.0))",
            borderRadius: 999,
          }}
        />

        {/* Content grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1.4fr 1fr",
            gap: 28,
            marginTop: 28,
            height: "100%",
          }}
        >
          {/* Left: Retention vs Churn analytics with a faux line + bars */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              background:
                "linear-gradient(180deg, rgba(20,28,45,0.8), rgba(10,13,20,0.6))",
              border: "1px solid rgba(59,130,246,0.15)",
              borderRadius: 16,
              padding: 20,
              boxShadow:
                "0 20px 60px rgba(0,0,0,0.25), inset 0 0 60px rgba(30,58,138,0.25)",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 10,
              }}
            >
              <div style={{ color: "#cbd5e1", fontSize: 22, fontWeight: 600 }}>
                Retention vs Churn
              </div>
              <div style={{ display: "flex", gap: 12 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <div
                    style={{
                      width: 10,
                      height: 10,
                      borderRadius: 999,
                      background: "#22d3ee",
                    }}
                  />
                  <div style={{ color: "#94a3b8", fontSize: 14 }}>Retention</div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <div
                    style={{
                      width: 10,
                      height: 10,
                      borderRadius: 999,
                      background: "#fb7185",
                    }}
                  />
                  <div style={{ color: "#94a3b8", fontSize: 14 }}>Churn</div>
                </div>
              </div>
            </div>
            {/* Bars */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 18,
                alignItems: "end",
                marginTop: 8,
                height: 200,
              }}
            >
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <div
                  style={{
                    height: 140,
                    background:
                      "linear-gradient(0deg, rgba(34,211,238,0.25), rgba(34,211,238,0.6))",
                    border: "1px solid rgba(34,211,238,0.4)",
                    borderRadius: 12,
                    boxShadow: "0 12px 32px rgba(34,211,238,0.12)",
                  }}
                />
                <div
                  style={{ color: "#94a3b8", fontSize: 14, textAlign: "center" }}
                >
                  Retention 82%
                </div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <div
                  style={{
                    height: 90,
                    background:
                      "linear-gradient(0deg, rgba(251,113,133,0.25), rgba(251,113,133,0.6))",
                    border: "1px solid rgba(251,113,133,0.4)",
                    borderRadius: 12,
                    boxShadow: "0 12px 32px rgba(251,113,133,0.12)",
                  }}
                />
                <div
                  style={{ color: "#94a3b8", fontSize: 14, textAlign: "center" }}
                >
                  Churn 18%
                </div>
              </div>
            </div>

            {/* Sparkline-like bars */}
            <div
              style={{
                display: "flex",
                gap: 6,
                alignItems: "end",
                marginTop: 18,
              }}
            >
              <Bar width={18} height={18} color="#60a5fa" opacity={0.35} />
              <Bar width={18} height={28} color="#60a5fa" opacity={0.45} />
              <Bar width={18} height={22} color="#60a5fa" opacity={0.5} />
              <Bar width={18} height={36} color="#60a5fa" opacity={0.65} />
              <Bar width={18} height={26} color="#60a5fa" opacity={0.55} />
              <Bar width={18} height={48} color="#60a5fa" opacity={0.8} />
              <Bar width={18} height={38} color="#60a5fa" opacity={0.6} />
              <Bar width={18} height={54} color="#60a5fa" opacity={0.9} />
              <Bar width={18} height={30} color="#60a5fa" opacity={0.55} />
              <Bar width={18} height={40} color="#60a5fa" opacity={0.7} />
            </div>
          </div>

          {/* Right: Feature importance and prediction */}
          <div
            style={{
              display: "grid",
              gridTemplateRows: "1fr auto",
              gap: 20,
            }}
          >
            {/* Feature importance */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                background:
                  "linear-gradient(180deg, rgba(20,28,45,0.8), rgba(10,13,20,0.6))",
                border: "1px solid rgba(147,197,253,0.15)",
                borderRadius: 16,
                padding: 20,
                boxShadow:
                  "0 20px 60px rgba(0,0,0,0.25), inset 0 0 60px rgba(14,165,233,0.18)",
              }}
            >
              <div style={{ color: "#cbd5e1", fontSize: 20, fontWeight: 600 }}>
                Feature Importance
              </div>
              <div style={{ marginTop: 12, display: "flex", flexDirection: "column", gap: 10 }}>
                {[
                  ["Tenure", 92],
                  ["Monthly Charges", 76],
                  ["Contract Type", 64],
                  ["Support Tickets", 51],
                  ["Payment Method", 33],
                ].map(([name, score]) => (
                  <div
                    key={name}
                    style={{
                      display: "grid",
                      gridTemplateColumns: "110px 1fr",
                      alignItems: "center",
                      gap: 12,
                    }}
                  >
                    <div style={{ color: "#94a3b8", fontSize: 14 }}>{name}</div>
                    <div
                      style={{
                        width: "100%",
                        height: 12,
                        background: "rgba(15,23,42,0.8)",
                        border: "1px solid rgba(59,130,246,0.2)",
                        borderRadius: 999,
                        overflow: "hidden",
                      }}
                    >
                      <div
                        style={{
                          width: `${score}%`,
                          height: "100%",
                          background:
                            "linear-gradient(90deg, rgba(99,102,241,0.85), rgba(34,211,238,0.85))",
                          boxShadow: "0 0 18px rgba(99,102,241,0.35)",
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            {/* Prediction */}
            <div
              style={{
                display: "flex",
                gap: 16,
                alignItems: "center",
                background:
                  "linear-gradient(180deg, rgba(20,28,45,0.8), rgba(10,13,20,0.6))",
                border: "1px solid rgba(34,197,94,0.18)",
                borderRadius: 16,
                padding: 16,
                boxShadow:
                  "0 20px 60px rgba(0,0,0,0.25), inset 0 0 40px rgba(34,197,94,0.15)",
              }}
            >
              <div
                style={{
                  width: 16,
                  height: "80%",
                  background:
                    "linear-gradient(180deg, rgba(34,197,94,0.8), rgba(16,185,129,0.2))",
                  borderRadius: 999,
                }}
              />
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <div style={{ color: "#bbf7d0", fontSize: 14 }}>
                  Model Prediction
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "baseline",
                    gap: 10,
                  }}
                >
                  <div style={{ fontSize: 32, fontWeight: 700, color: "#f0fdf4" }}>
                    Retained
                  </div>
                  <div style={{ color: "#86efac", fontSize: 18 }}>P(Churn) 0.21</div>
                </div>
                <div style={{ display: "flex", gap: 10 }}>
                  <Stat label="Precision" value="0.88" accent="#60a5fa" />
                  <Stat label="Recall" value="0.81" accent="#34d399" />
                  <Stat label="AUC" value="0.92" accent="#f472b6" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer muted labels */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            color: "#64748b",
            fontSize: 14,
            marginTop: 10,
          }}
        >
          <div>Customer analytics, retention vs churn</div>
          <div>Feature importance ? Model prediction</div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: interSemiBold
        ? [
            {
              name: "Inter",
              data: interSemiBold,
              weight: 600,
              style: "normal",
            },
          ]
        : [],
    }
  );
}

