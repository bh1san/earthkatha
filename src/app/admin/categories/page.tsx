import { getCategories } from "@/features/articles/repository";
import { DEMO_ADMIN_ARTICLES } from "@/features/admin/demo-store";

export default function AdminCategoriesPage() {
  const categories = getCategories();

  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-ek-red">Taxonomy</p>
        <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-ek-ink mt-1">
          Categories
        </h1>
      </div>

      <div className="bg-ek-white border border-ek-line overflow-x-auto">
        <table className="w-full text-sm min-w-[600px]">
          <thead>
            <tr className="border-b border-ek-line bg-[#FAF9F7] text-left text-[11px] uppercase tracking-wider text-ek-muted">
              <th className="py-3 px-4">Order</th>
              <th className="py-3 px-4">English Name</th>
              <th className="py-3 px-4">Nepali Name</th>
              <th className="py-3 px-4">Slug</th>
              <th className="py-3 px-4">Header Nav</th>
              <th className="py-3 px-4 text-right">Articles</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ek-line">
            {categories.map((cat) => {
              const count = DEMO_ADMIN_ARTICLES.filter((a) => a.categorySlug === cat.slug).length;
              return (
                <tr key={cat.id} className="hover:bg-ek-cream/35">
                  <td className="py-3 px-4 font-mono text-xs text-ek-muted">{cat.displayOrder}</td>
                  <td className="py-3 px-4 font-semibold text-ek-ink">{cat.name.en}</td>
                  <td className="py-3 px-4 text-ek-ink">{cat.name.np}</td>
                  <td className="py-3 px-4 font-mono text-xs text-ek-red">{cat.slug}</td>
                  <td className="py-3 px-4 text-xs">
                    {cat.featuredInNav ? (
                      <span className="px-2 py-0.5 bg-ek-ink text-ek-cream font-semibold">Yes</span>
                    ) : (
                      <span className="text-ek-muted">Directory</span>
                    )}
                  </td>
                  <td className="py-3 px-4 text-right font-mono font-semibold">{count}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
