import type { ReactNode } from 'react';

type Props = {
  title: string;
  children?: ReactNode;
};

export default function PageShell({ title, children }: Props) {
  return (
    <main style={{ maxWidth: 1100, margin: '0 auto', padding: 24, fontFamily: 'Inter, sans-serif' }}>
      <h1>{title}</h1>
      {children}
    </main>
  );
}
