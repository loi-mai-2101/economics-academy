// Sơ đồ, cột và khung hình dùng chung cho mọi môn. Hình riêng của môn nằm trong thư mục môn đó.
import { ArrowRight } from 'lucide-react';
import type { ReactNode } from 'react';
import type { Block, Pic as PicData } from '../types';
import { ICONS } from './icons';

export const Flow = ({ steps }: Extract<Block, { t: 'flow' }>) => (
  <ol className="flow">{steps.map(([icon, title, note], i) => { const I = ICONS[icon]; return (
    <li key={i}>{i > 0 && <ArrowRight className="flow-arrow" aria-hidden />}<span className="flow-icon"><I aria-hidden /></span><b>{title}</b>{note && <small>{note}</small>}</li>); })}</ol>
);

export function Bars({ title, unit, rows, line }: Extract<Block, { t: 'bars' }>) {
  const max = Math.max(...rows.map((r) => r[1]), line?.[1] ?? 0);
  return (
    <figure className="cbars"><figcaption>{title}</figcaption>
      <div className="cbars-in">{rows.map(([k, v]) => (
        <div key={k} className="cbar"><span>{k}</span><div className="cbar-track"><i style={{ width: `${(v / max) * 100}%` }} className={line && v < line[1] ? 'under' : ''} />{line && <u style={{ left: `${(line[1] / max) * 100}%` }} />}</div><b>{v.toLocaleString('vi-VN')} {unit}</b></div>))}</div>
      {line && <p className="cbars-line"><u /> {line[0]}</p>}
    </figure>
  );
}

export const Pic = ({ pic }: { pic: PicData }) => <figure className="pic"><svg viewBox={pic.box} role="img" aria-label={pic.alt}>{pic.body}</svg></figure>;
export const Cover = ({ body }: { body: ReactNode }) => <svg className="cover" viewBox="0 0 124 98" aria-hidden>{body}</svg>;
