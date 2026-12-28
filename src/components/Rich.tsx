import type { ReactNode } from 'react';
/** Chỉ hỗ trợ **đậm**. */
export const Rich = ({ text }: { text: string }): ReactNode => text.split('**').map((s, i) => (i % 2 ? <strong key={i}>{s}</strong> : s));
