import { ImageResponse } from 'next/og'

export const size = {
  width: 1200,
  height: 630,
}

export const contentType = 'image/png'

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #0A1628 0%, #112D5E 50%, #1E4D96 100%)',
          fontFamily: 'sans-serif',
        }}
      >
        {/* Logo area */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 80,
            height: 80,
            borderRadius: 16,
            background: 'rgba(255,255,255,0.1)',
            marginBottom: 32,
          }}
        >
          <span style={{ fontSize: 40, color: '#D97706' }}>A</span>
        </div>

        {/* Title */}
        <h1
          style={{
            fontSize: 48,
            fontWeight: 800,
            color: '#FFFFFF',
            textAlign: 'center',
            lineHeight: 1.2,
            margin: '0 60px 16px',
          }}
        >
          Agency Name
        </h1>

        {/* Subtitle */}
        <p
          style={{
            fontSize: 24,
            color: '#7EB0E8',
            textAlign: 'center',
            margin: '0 80px',
            lineHeight: 1.4,
          }}
        >
          Website · Mobile App · Zalo Mini App · Digital Transformation
        </p>

        {/* Bottom bar */}
        <div
          style={{
            position: 'absolute',
            bottom: 40,
            display: 'flex',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <span style={{ fontSize: 16, color: '#94A3B8' }}>yourdomain.vn</span>
        </div>
      </div>
    ),
    { ...size }
  )
}
