export function EmptyState({ title, description }: { title: string; description?: string }) {
  return (
    <div className="rounded-3xl border border-dashed border-white/10 bg-white/[0.03] px-6 py-14 text-center">
      <div className="mx-auto mb-4 h-14 w-14 rounded-2xl bg-white/5" />
      <h3 className="text-base font-medium text-white">{title}</h3>
      {description ? <p className="mt-2 text-sm text-white/55">{description}</p> : null}
    </div>
  );
}
