export function InfoPage({
  title,
  body,
  children,
}: {
  title: string;
  body: string;
  children?: React.ReactNode;
}) {
  return (
    <article className="zg-container max-w-3xl py-8">
      <h1 className="text-2xl font-semibold text-charcoal">{title}</h1>
      <p className="mt-4 text-sm leading-7 text-muted">{body}</p>
      {children}
    </article>
  );
}
