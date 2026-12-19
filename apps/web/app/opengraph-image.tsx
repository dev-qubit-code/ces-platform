import {ImageResponse} from 'next/og';
import {readFile} from 'node:fs/promises';
import {join} from 'node:path';

export const alt = 'CES Platform — جمعية هندسة الحاسوب';
export const size = {width: 1200, height: 630};
export const contentType = 'image/png';

export default async function OpengraphImage() {
  const logo = await readFile(join(process.cwd(), 'public', 'ces-logo.png'));
  const logoBase64 = `data:image/png;base64,${logo.toString('base64')}`;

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
          background: 'linear-gradient(135deg, #1C2A39 0%, #0E4E84 100%)',
          color: '#EDF5FB',
          fontFamily: 'sans-serif'
        }}
      >
        <div style={{display: 'flex', alignItems: 'center', gap: 24}}>
          <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', width: 104, height: 104, borderRadius: 28, background: '#ffffff', padding: 12}}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={logoBase64} width={80} height={80} alt='' />
          </div>
          <div style={{display: 'flex', flexDirection: 'column'}}>
            <span style={{fontSize: 30, fontWeight: 700, letterSpacing: 2}}>CES PLATFORM</span>
            <span style={{fontSize: 22, color: '#D4A72C', fontWeight: 700}}>Computer Engineering Society</span>
          </div>
        </div>

        <div style={{display: 'flex', flexDirection: 'column', gap: 20}}>
          <span style={{fontSize: 72, fontWeight: 800, lineHeight: 1.1}}>Past exams, notes &amp; student work</span>
          <span style={{fontSize: 30, color: 'rgba(237,245,251,0.75)'}}>Free study resources for Computer Engineering students</span>
        </div>

        <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
          <span style={{width: 84, height: 8, borderRadius: 99, background: '#D4A72C'}} />
          <span style={{fontSize: 24, color: 'rgba(237,245,251,0.7)'}}>ces-platform-dev.vercel.app</span>
        </div>
      </div>
    ),
    {...size}
  );
}
