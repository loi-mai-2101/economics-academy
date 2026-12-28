import temml from 'temml';
import type { ReactNode } from 'react';

const cache = new Map<string, string>();
/** LaTeX → MathML do trình duyệt tự vẽ, không cần font hay mạng. */
export function tex(src: string, display = false): string {
  const key = `${display}${src}`;
  if (!cache.has(key)) cache.set(key, temml.renderToString(src, { displayMode: display, throwOnError: false }));
  return cache.get(key)!;
}
const Tex = ({ src }: { src: string }) => <span className="tex" dangerouslySetInnerHTML={{ __html: tex(src) }} />;

/** **đậm** và `công thức LaTeX` trong dòng. */
export const Rich = ({ text }: { text: string }): ReactNode =>
  text.split('`').map((part, i) => (i % 2 ? <Tex key={i} src={part} /> : part.split('**').map((s, j) => (j % 2 ? <strong key={`${i}-${j}`}>{s}</strong> : s))));
