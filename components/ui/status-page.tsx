interface StatusPageProps {
  title: string;
  description: string;
  children: React.ReactNode;
}

/** Shared frame for the error, not-found and offline screens. */
export const StatusPage = ({ title, description, children }: StatusPageProps) => (
  <main id="content" tabIndex={-1} className="page section outline-none">
    <div className="stripe mb-8 w-24" aria-hidden />
    <h1 className="title max-w-2xl text-navy">{title}</h1>
    <p className="lead mt-4 max-w-xl text-muted">{description}</p>
    <div className="mt-8">{children}</div>
  </main>
);
