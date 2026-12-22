import { getAllAuthors } from "@/features/articles/repository";
import { DEMO_ADMIN_ARTICLES } from "@/features/admin/demo-store";

export default function AdminAuthorsPage() {
  const authors = getAllAuthors();

  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-ek-red">Editorial</p>
        <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-ek-ink mt-1">
          Authors &amp; Contributors
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {authors.map((author) => {
          const count = DEMO_ADMIN_ARTICLES.filter((a) => a.authorId === author.id).length;
          return (
            <div key={author.id} className="bg-ek-white border border-ek-line p-5 flex gap-4 items-start">
              <div className="h-12 w-12 rounded-full bg-ek-ink text-ek-cream flex items-center justify-center font-editorial font-bold shrink-0">
                {author.name.en.slice(0, 2).toUpperCase()}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-base font-bold text-ek-ink truncate">{author.name.en}</h2>
                  <span className="text-[11px] font-mono bg-ek-cream border border-ek-line px-2 py-0.5 shrink-0">
                    {count} stories
                  </span>
                </div>
                <p className="text-xs font-semibold text-ek-red mt-0.5">{author.roleTitle.en}</p>
                <p className="text-xs text-ek-muted mt-2 leading-relaxed">{author.bio.en}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
