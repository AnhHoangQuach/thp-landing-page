import { ImageResponse } from "next/og";

export const alt = "Thiên Hân Phát Hotel — Đà Nẵng";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Loads a Google font subset containing exactly the glyphs we render (Vietnamese diacritics included). */
async function loadFont(family: string, weight: number, text: string): Promise<ArrayBuffer | null> {
  try {
    const css = await (
      await fetch(`https://fonts.googleapis.com/css2?family=${family}:wght@${weight}&text=${encodeURIComponent(text)}`)
    ).text();
    const url = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1];
    if (!url) return null;
    return await (await fetch(url)).arrayBuffer();
  } catch {
    return null;
  }
}

export default async function OpengraphImage() {
  const title = "Thiên Hân Phát";
  const tagline = "Chạm đến Đà Nẵng. Tận hưởng từng khoảnh khắc.";
  const meta = "Phòng nghỉ · Thuê xe máy · Vé Bà Nà Hills · Combo du lịch";
  const address = "580 Nguyễn Hữu Thọ, Đà Nẵng";
  const [display, body] = await Promise.all([
    loadFont("Playfair+Display", 600, `${title}${tagline}HOTEL`),
    loadFont("Be+Vietnam+Pro", 500, `${meta}${address}`),
  ]);
  const fonts = [
    ...(display ? [{ name: "Display", data: display, weight: 600 as const, style: "normal" as const }] : []),
    ...(body ? [{ name: "Body", data: body, weight: 500 as const, style: "normal" as const }] : []),
  ];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "radial-gradient(120% 120% at 0% 100%, #176B62 0%, #123C3A 45%, #071A19 100%)",
          color: "#FAF8F3",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontFamily: "Body", fontSize: 22, letterSpacing: 6, color: "#DCC4A1" }}>
          <div style={{ width: 48, height: 2, background: "#C6A477" }} />
          HOTEL · ĐÀ NẴNG
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontFamily: "Display", fontSize: 112, lineHeight: 1.1 }}>{title}</div>
          <div style={{ fontFamily: "Display", fontSize: 42, marginTop: 20, color: "#DCC4A1" }}>{tagline}</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "Body", fontSize: 24, color: "rgba(250,248,243,0.75)" }}>
          <span>{meta}</span>
          <span>{address}</span>
        </div>
      </div>
    ),
    { ...size, fonts: fonts.length ? fonts : undefined },
  );
}
