import { getAllDemoTags } from "@/features/admin/demo-store";

export default function AdminTagsPage() {
  const tags = getAllDemoTags();

  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-ek-red">Taxonomy</p>
        <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-ek-ink mt-1">
          Tags &amp; Topic Index
        </h1>
      </div>

      <div className="bg-ek-white border border-ek-line p-6 flex flex-wrap gap-3">
        {tags.map((tag) => (
          <div
            key={tag.slug}
            className="inline-flex items-center gap-2 px-3 py-2 border border-ek-line bg-ek-cream/50 text-sm"
          >
            <span className="font-semibold text-ek-ink">#{tag.slug}</span>
            <span className="text-xs font-mono bg-ek-white border border-ek-line px-1.5 py-0.5 text-ek-muted">
              {tag.count}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
