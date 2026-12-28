// Hình minh hoạ và sơ đồ tĩnh trong bài giảng. Màu theo đúng vai trò như đồ thị kéo thử.
import { ArrowDown, ArrowRight, ArrowUp, Calendar, CircleOff, CloudFog, Coins, Dices, Eye, Factory, HeartPulse, House, Package, PiggyBank, Scale, Signature, Store, Users, UsersRound, type LucideIcon } from 'lucide-react';
import type { Block, IconName, PicId } from '../types';

const ICONS: Record<IconName, LucideIcon> = { up: ArrowUp, down: ArrowDown, box: Package, queue: UsersRound, scale: Scale, coins: Coins, store: Store, people: Users, fund: PiggyBank, heal: HeartPulse, eye: Eye, sign: Signature, dice: Dices, factory: Factory, smoke: CloudFog, home: House, calendar: Calendar, zero: CircleOff };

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

const Axes = ({ x = 0, w = 200, h = 150 }: { x?: number; w?: number; h?: number }) => <path className="ax" d={`M${x + 24} 22V${h}H${x + w}`} />;
const PICS: Record<PicId, { alt: string; box: string; body: React.ReactNode }> = {
  slopes: { alt: 'Hai đường cầu: dốc đứng là ít co giãn, thoải là co giãn. Cùng một mức tăng giá, lượng mua giảm ít ở bên trái và giảm nhiều ở bên phải.', box: '0 0 480 200', body: <>
    <Axes /><path className="s c1" d="M74 24 122 144" /><path className="gd" d="M24 60H88V150M24 100H104V150" /><text x="112" y="50">Insulin</text><text className="sm" x="112" y="68">đắt vẫn phải mua</text><text className="b" x="24" y="180">Ít co giãn</text>
    <Axes x={250} w={230} /><path className="s c1" d="M280 48 470 118" /><path className="gd" d="M274 60H313V150M274 100H421V150" /><text className="end" x="478" y="26">Một nhãn bánh quy</text><text className="sm end" x="478" y="44">giá đổi, khách bỏ đi</text><text className="b" x="274" y="180">Co giãn</text></> },
  indiff: { alt: 'Ba đường bàng quan. Đường càng xa gốc toạ độ, mức hài lòng càng cao.', box: '0 0 480 220', body: <>
    <Axes w={400} h={190} /><path className="s c2 lo" d="M46 60Q60 160 200 176" /><path className="s c2 mid" d="M90 40Q108 132 276 150" /><path className="s c2" d="M140 26Q160 100 350 120" />
    <text x="206" y="180">vui 1</text><text x="282" y="154">vui 2</text><text x="356" y="124">vui 3</text><path className="arr" d="M96 150 196 62M196 62l-13 3M196 62l-4 13" /><text className="b" x="204" y="58">càng xa càng thích</text><text className="sm" x="330" y="208">Phim</text><text className="sm" x="4" y="15">Hoà nhạc</text></> },
  lrac: { alt: 'Đường chi phí bình quân dài hạn hình chữ U: giảm khi có lợi thế quy mô, phẳng ở giữa, tăng khi quá to.', box: '0 0 480 220', body: <>
    <Axes w={470} h={180} /><path className="s c1" d="M44 34C80 118 130 138 190 140H300C360 138 410 110 450 52" /><path className="gd" d="M180 24V180M310 24V180" /><text className="b" x="66" y="202">To ra thì rẻ</text><text className="b" x="212" y="202">Như nhau</text><text className="b" x="346" y="202">To quá, đắt lên</text><text className="sm" x="30" y="16">Chi phí bình quân dài hạn</text></> },
  zones: { alt: 'Thước giá chia ba vùng: dưới AVC thì đóng cửa, giữa AVC và ATC thì lỗ nhưng vẫn làm, trên ATC thì có lãi.', box: '0 0 480 130', body: <>
    <rect className="fl bad" x="10" y="38" width="150" height="38" rx="6" /><rect className="fl c2" x="164" y="38" width="150" height="38" rx="6" /><rect className="fl c3" x="318" y="38" width="150" height="38" rx="6" />
    <text className="b mid-t" x="85" y="62">Đóng cửa</text><text className="b mid-t" x="239" y="62">Lỗ, vẫn làm</text><text className="b mid-t" x="393" y="62">Có lãi</text><path className="tk" d="M162 28V86M316 28V86" /><text className="mid-t" x="162" y="104">đáy AVC</text><text className="mid-t" x="316" y="104">đáy ATC</text><text className="sm" x="10" y="22">Giá thấp</text><text className="sm end" x="468" y="22">Giá cao</text></> },
  ladder: { alt: 'Thang giá của một đôi giày: hãng chịu bán từ 35 đô, giá 60 đô, bạn sẵn lòng trả 90 đô. Hãng lời 25, bạn lời 30.', box: '0 0 480 140', body: <>
    <rect className="fl c2" x="60" y="46" width="150" height="38" rx="6" /><rect className="fl c1" x="214" y="46" width="180" height="38" rx="6" /><text className="b mid-t" x="135" y="70">Hãng lời $25</text><text className="b mid-t" x="304" y="70">Bạn lời $30</text><path className="tk" d="M60 36V94M212 28V94M394 36V94" />
    <text className="mid-t" x="60" y="112">$35</text><text className="sm mid-t" x="60" y="130">chịu bán</text><text className="b mid-t" x="212" y="112">$60</text><text className="sm mid-t" x="212" y="130">giá thật</text><text className="mid-t" x="394" y="112">$90</text><text className="sm mid-t" x="394" y="130">sẵn lòng trả</text></> },
  prospect: { alt: 'Đường giá trị của lý thuyết triển vọng: phía mất dốc hơn phía được, nên mất 100 đô đau hơn được 100 đô sướng.', box: '0 0 480 240', body: <>
    <path className="ax" d="M60 110H420M240 14V228" /><path className="s c3" d="M240 110C270 74 330 62 410 58" /><path className="s bad" d="M240 110C216 176 160 200 74 210" /><path className="gd" d="M340 110V62H240M140 110V199H240" />
    <text className="mid-t" x="340" y="128">được $100</text><text className="mid-t" x="140" y="102">mất $100</text><text className="b end" x="232" y="58">sướng chừng này</text><text className="b" x="248" y="203">đau chừng này</text></> },
};
export const Pic = ({ id }: { id: PicId }) => <figure className="pic"><svg viewBox={PICS[id].box} role="img" aria-label={PICS[id].alt}>{PICS[id].body}</svg></figure>;

/** Hình bìa chương: đồ thị đặc trưng của chính chương đó. */
const COVERS: Record<number, React.ReactNode> = {
  1: <><path className="a c1" d="M16 14C70 14 104 40 108 84H16Z" /><path className="s c1" d="M16 14C70 14 104 40 108 84" /><circle cx="80" cy="35" r="5" /></>,
  2: <><path className="s c1" d="M22 16 104 78" /><path className="s c2" d="M22 78 104 16" /><circle cx="63" cy="47" r="5" /></>,
  3: <><path className="a c3" d="M16 40H56V84H16Z" /><path className="s c1" d="M20 10 104 78" /><circle cx="56" cy="40" r="5" /></>,
  4: <><path className="a c1" d="M16 20 96 84H16Z" /><path className="s c1" d="M16 20 96 84" /><path className="s c2" d="M36 12C40 50 62 60 108 64" /><circle cx="51" cy="48" r="5" /></>,
  5: <><path className="s c1" d="M22 14C40 62 70 58 106 34" /><path className="s c2" d="M22 56C46 90 74 70 98 12" /><circle cx="78" cy="51" r="5" /></>,
  6: <><path className="a c3" d="M16 30H86V50H16Z" /><path className="s c4" d="M16 30H108" /><path className="s c2" d="M24 62C46 88 72 62 94 14" /><circle cx="86" cy="30" r="5" /></>,
  7: <><path className="a c1" d="M16 12 63 47H16Z" /><path className="a c2" d="M16 82 63 47H16Z" /><path className="s c1" d="M16 12 106 79" /><path className="s c2" d="M16 82 106 15" /></>,
  8: <><path className="a c3" d="M16 34H50V66H16Z" /><path className="a bad" d="M50 34 90 66H50Z" /><path className="s c1" d="M16 10 108 80" /><path className="s c2" d="M16 66H108" /><path className="s c4" d="M16 10 58 84" /></>,
  9: <><rect className="a c1" x="20" y="14" width="40" height="33" /><rect className="a c2" x="64" y="14" width="40" height="33" /><rect className="a c2" x="20" y="51" width="40" height="33" /><rect className="a c3" x="64" y="51" width="40" height="33" /><circle cx="84" cy="67" r="5" /></>,
  10: <><path className="a c1" d="M20 14H34V84H20ZM40 30H54V84H40ZM60 46H74V84H60ZM80 62H94V84H80Z" /><path className="s c2" d="M16 46H108" /></>,
  11: <><path className="s c1" d="M22 34H98M86 24 98 34 86 44" /><path className="s c2" d="M98 64H22M34 54 22 64 34 74" /></>,
  12: <><path className="s c2" d="M16 84 104 14" /><path className="s c1" d="M16 84 104 40" /><circle cx="62" cy="61" r="5" /></>,
  13: <><path className="a c1" d="M18 84C70 78 98 54 106 12Z" /><path className="s dash" d="M18 84 106 12" /><path className="s c1" d="M18 84C70 78 98 54 106 12" /></>,
  14: <><path className="a bad" d="M52 40 74 57V24Z" /><path className="s c1" d="M18 14 106 82" /><path className="s c2" d="M34 88 108 30" /><path className="s c3" d="M18 66 92 10" /></>,
  15: <><path className="ax" d="M14 48H110M62 8V88" /><path className="s c3" d="M62 48C74 32 92 27 108 26" /><path className="s bad" d="M62 48C52 74 36 82 16 84" /></>,
};
export const Cover = ({ id }: { id: number }) => <svg className="cover" viewBox="0 0 124 98" aria-hidden><path className="ax" d={id === 15 || id === 9 || id === 11 ? '' : 'M16 8V84H112'} />{COVERS[id]}</svg>;
