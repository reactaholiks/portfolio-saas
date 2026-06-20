// Shown when there's no CMS content to render (e.g. no Home page set yet).
export default function EmptyState({
  title = "No content found",
  message = "There's nothing to show here yet. Add content in the Studio and publish it.",
}: {
  title?: string;
  message?: string;
}) {
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-6 py-24 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-full border border-line text-bronze">
        <svg
          viewBox="0 0 24 24"
          className="h-6 w-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M9 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-4" />
          <path d="M14 3h7v7" />
          <path d="M21 3 11 13" />
        </svg>
      </span>
      <h1 className="mt-6 font-display text-2xl tracking-tight text-bone">
        {title}
      </h1>
      <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">{message}</p>
    </section>
  );
}
