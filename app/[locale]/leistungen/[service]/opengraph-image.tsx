import { ImageResponse } from 'next/og';
import { services } from '@/data/services';

export const runtime = 'edge';
export const alt = 'RS Creative Webdesign — Leistung';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image({
  params,
}: {
  params: { locale: string; service: string };
}) {
  const service = services.find((s) => s.slug === params.service);
  const serviceName = service?.name ?? 'Unsere Leistungen';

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
          {/* Category badge */}
          <div
            style={{
              display: 'flex',
            }}
          >
            <span
              style={{
                fontSize: '16px',
                fontWeight: 600,
                color: '#7EB4E2',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                background: 'rgba(126, 180, 226, 0.12)',
                padding: '8px 20px',
                borderRadius: '6px',
              }}
            >
              Leistung
            </span>
          </div>
          <h1
            style={{
              fontSize: '58px',
              fontWeight: 700,
              color: '#ffffff',
              lineHeight: 1.1,
              margin: 0,
              maxWidth: '900px',
            }}
          >
            {serviceName}
          </h1>
          <p
            style={{
              fontSize: '26px',
              fontWeight: 400,
              color: 'rgba(255, 255, 255, 0.6)',
              margin: 0,
            }}
          >
            RS Creative Webdesign · Stuttgart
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
