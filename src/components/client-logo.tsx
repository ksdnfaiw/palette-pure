import { useState } from 'react';
import dell from '@/assets/client-dell.svg.asset.json';
import dxc from '@/assets/client-dxc.png.asset.json';
import ey from '@/assets/client-ey-logo.svg.asset.json';
import jll from '@/assets/client-jll.svg.asset.json';
import knightFrank from '@/assets/client-knight-frank.svg.asset.json';
import wipro from '@/assets/client-wipro.svg.asset.json';

// Authentic assets sourced from the respective companies' public websites.
const logos: Record<string, string> = {
  Dell: dell.url, DXC: dxc.url, 'E&Y': ey.url, JLL: jll.url,
  'Knight Frank': knightFrank.url, Wipro: wipro.url,
};

export function ClientLogo({ name }: { name: string }) {
  const [failed, setFailed] = useState(false);
  const src = logos[name];
  return <div className="client-logo" data-brand={name}>
    {src && !failed
      ? <img src={src} alt={name} width={130} height={52} loading="lazy" onError={() => setFailed(true)} />
      : <span>{name}</span>}
  </div>;
}