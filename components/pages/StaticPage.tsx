import PageShell from '../ui/PageShell';

export default function StaticPage({ title, content }: { title: string; content: string }) {
  return (
    <PageShell title={title}>
      <p>{content}</p>
    </PageShell>
  );
}
