interface StatusPageProps {
  title: string;
  description: string;
  actions: React.ReactNode;
  /** Stands on the red stripe, beside or below the text. */
  art: React.ReactNode;
  /** Sits on the blue base. */
  children: React.ReactNode;
}

/** Shared frame for the 404, offline and error screens. */
export const StatusPage = ({ title, description, actions, art, children }: StatusPageProps) => (
  <main id="content" tabIndex={-1} className="status outline-none">
    <div className="page status-wall">
      <div className="pt-10 sm:pt-14 lg:pb-20 lg:pt-16">
        <h1 className="display text-navy">{title}</h1>
        <p className="lead mt-5 max-w-md text-muted">{description}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">{actions}</div>
      </div>
      <div className="status-art">{art}</div>
    </div>

    <div className="on-paint bg-paint text-white">
      <div className="stripe stripe-paint" aria-hidden />
      <div className="page pb-12 pt-10 lg:pb-14 lg:pt-12">{children}</div>
    </div>
  </main>
);
