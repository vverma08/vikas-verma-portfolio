import { ImageResponse } from 'next/og';

export const dynamic = 'force-static';
export const alt = 'Vikas Verma — Full-Stack Developer & AI Engineer';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          background: '#090b0d',
          color: '#edf2ef',
          fontFamily: 'sans-serif',
          position: 'relative',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: -160,
            right: -120,
            width: 520,
            height: 520,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(182,243,106,0.18) 0%, rgba(9,11,13,0) 70%)',
          }}
        />

        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <div
            style={{
              width: 58,
              height: 58,
              borderRadius: 14,
              background: '#b6f36a',
              color: '#11180c',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 30,
              fontWeight: 800,
              letterSpacing: -2,
            }}
          >
            V.
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: 20, fontWeight: 700, letterSpacing: 2 }}>VIKAS VERMA</span>
            <span style={{ fontSize: 13, color: '#88968e', letterSpacing: 2.5, marginTop: 2 }}>
              DEVELOPER PORTFOLIO
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 960 }}>
          <div style={{ fontSize: 16, color: '#b6f36a', letterSpacing: 3, fontWeight: 600 }}>
            OPEN TO ROLES &amp; PROJECTS
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'baseline',
              fontSize: 78,
              fontWeight: 800,
              lineHeight: 1.04,
              letterSpacing: -3,
            }}
          >
            Full-Stack Developer
            <span style={{ color: '#b6f36a' }}>.</span>
          </div>
          <div style={{ fontSize: 30, color: '#9ca8a2', lineHeight: 1.35, fontWeight: 500 }}>
            Building scalable web platforms, cloud infrastructure &amp; AI-powered systems.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '1px solid #222b2e',
            paddingTop: 24,
            fontSize: 18,
            color: '#929e9a',
          }}
        >
          <div style={{ display: 'flex', gap: 14 }}>
            <span style={{ color: '#c8e3a8' }}>Laravel · Symfony · Drupal</span>
            <span>|</span>
            <span style={{ color: '#c8e3a8' }}>React · Next.js</span>
            <span>|</span>
            <span style={{ color: '#c8e3a8' }}>Python · AI · Docker</span>
          </div>
          <div style={{ color: '#b6f36a', fontWeight: 600 }}>github.com/vverma08</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
