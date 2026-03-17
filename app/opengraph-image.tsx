import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'RS Creative Webdesign — Professionelle Websites aus Stuttgart';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '60px 80px',
          background: 'linear-gradient(135deg, #1a2332 0%, #2c3e50 100%)',
          fontFamily: 'sans-serif',
        }}
      >
        {/* Logo text top-left */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
          }}
        >
          <div
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '10px',
              background: '#7EB4E2',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '20px',
              fontWeight: 700,
              color: '#1a2332',
            }}
          >
            RS
          </div>
          <span
            style={{
              fontSize: '22px',
              fontWeight: 500,
              color: 'rgba(255, 255, 255, 0.7)',
              letterSpacing: '0.02em',
            }}
          >
            RS Creative Webdesign
          </span>
        </div>

        {/* Main content */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
          }}
        >
          <h1
            style={{
              fontSize: '64px',
              fontWeight: 700,
              color: '#ffffff',
              lineHeight: 1.1,
              margin: 0,
              maxWidth: '900px',
            }}
          >
            Professionelle Websites aus Stuttgart
          </h1>
          <p
            style={{
              fontSize: '28px',
              fontWeight: 400,
              color: '#7EB4E2',
              margin: 0,
              letterSpacing: '0.03em',
            }}
          >
            Webdesign · SEO · Branding · KI-Lösungen
          </p>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <span
            style={{
              fontSize: '18px',
              color: 'rgba(255, 255, 255, 0.4)',
            }}
          >
            rs-creative.de
          </span>
          <div
            style={{
              width: '60px',
              height: '3px',
              background: '#7EB4E2',
              borderRadius: '2px',
            }}
          />
        </div>
      </div>
    ),
    { ...size },
  );
}
