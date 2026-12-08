const categoryStyle = {
  Filme: "bg-sky-500/10 text-sky-300 border-sky-500/30",
  Livro: "bg-amber-500/10 text-amber-300 border-amber-500/30",
  Jogo: "bg-fuchsia-500/10 text-fuchsia-300 border-fuchsia-500/30",
  Série: "bg-violet-500/10 text-violet-300 border-violet-500/30",
};

function CardReviews({ author, title, content, rating, category, date }) {
  const initials = author.replace("@", "").slice(0, 2).toUpperCase();

  return (
    <article className="group flex flex-col rounded-2xl border border-white/10 bg-slate-900/60 p-6 text-left transition duration-300 hover:-translate-y-1 hover:border-emerald-400/50 hover:shadow-xl hover:shadow-emerald-500/10">
      <div className="mb-4 flex items-center justify-between">
        <span className={`rounded-full border px-3 py-1 text-xs font-medium ${categoryStyle[category]}`}>
          {category}
        </span>
        <span className="text-xs text-slate-500">{date}</span>
      </div>

      <h3 className="text-lg font-semibold text-white transition group-hover:text-emerald-300">
        {title}
      </h3>

      <div className="mt-2 flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((n) => (
          <i
            key={n}
            className={`fa-solid fa-star text-sm ${n <= rating ? "text-amber-400" : "text-slate-700"}`}
          ></i>
        ))}
        <span className="ml-2 text-xs text-slate-500">{rating}.0</span>
      </div>

      <p className="mt-4 flex-grow text-sm leading-relaxed text-slate-400">{content}</p>

      <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500/20 text-xs font-bold text-emerald-300">
            {initials}
          </span>
          <span className="text-sm text-slate-300">{author}</span>
        </div>
        <span className="flex items-center gap-1 text-xs text-slate-500">
          <i className="fa-regular fa-heart"></i> 12
        </span>
      </div>
    </article>
  );
}

export default CardReviews;