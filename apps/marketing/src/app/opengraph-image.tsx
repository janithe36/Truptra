import { ImageResponse } from "next/og";

export const runtime = "edge";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Ziyavo — Calm Operating System for Indian Dine-In Restaurants";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          backgroundColor: "#EA580C",
          backgroundImage:
            "radial-gradient(circle at 82% 28%, rgba(255,255,255,0.22) 0%, rgba(234,88,12,0) 55%)",
          color: "#FFFFFF",
          border: "12px solid #171717",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
              fontSize: "34px",
              fontWeight: 800,
              letterSpacing: "-0.02em",
            }}
          >
            <div
              style={{
                width: "56px",
                height: "56px",
                borderRadius: "14px",
                backgroundColor: "#171717",
                color: "#F5B841",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "30px",
                fontWeight: 900,
              }}
            >
              Z
            </div>
            <span>Ziyavo</span>
          </div>
          <div
            style={{
              backgroundColor: "#FFFBF2",
              color: "#15803D",
              border: "4px solid #171717",
              borderRadius: "9999px",
              padding: "10px 24px",
              fontSize: "20px",
              fontWeight: 800,
            }}
          >
            EARLY ACCESS · 0% COMMISSION
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "78px",
              fontWeight: 900,
              lineHeight: 1.02,
              letterSpacing: "-0.03em",
              color: "#FFFFFF",
            }}
          >
            One calm OS for Indian dine-in.
          </div>
          <div
            style={{
              fontSize: "30px",
              fontWeight: 600,
              color: "#FEF08A",
              maxWidth: "900px",
            }}
          >
            Floor Map · Station KDS · Waiter App · Optional Zero-Login QR · GST Billing
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "3px solid rgba(255,255,255,0.35)",
            paddingTop: "24px",
            fontSize: "22px",
            fontWeight: 700,
            color: "#FFFBF2",
          }}
        >
          <span>Try the 8-module interactive sandbox — zero signup gate</span>
          <span
            style={{
              color: "#171717",
              backgroundColor: "#F5B841",
              padding: "8px 20px",
              borderRadius: "9999px",
              border: "3px solid #171717",
            }}
          >
            Pune Founding Pilot
          </span>
        </div>
      </div>
    ),
    { ...size },
  );
}
