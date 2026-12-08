import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="fixed top-0 z-50 w-full border-b border-white/10 bg-slate-950/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-4">
        <Link to="/" className="flex items-center gap-2 text-lg font-bold text-white">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500 text-slate-950">
            <i className="fa-solid fa-star text-sm"></i>
          </span>
          <span>Reviews<span className="text-emerald-400">Hub</span></span>
        </Link>

        <div className="hidden w-full max-w-md items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 md:flex">
          <i className="fa-solid fa-magnifying-glass text-sm text-slate-400"></i>
          <input
            placeholder="Buscar filmes, livros, jogos..."
            className="w-full bg-transparent text-sm text-white placeholder-slate-500 outline-none"
          />
        </div>

        <Link
          to="/login"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition hover:border-emerald-400 hover:text-emerald-400"
        >
          <i className="fa-solid fa-user"></i>
        </Link>
      </div>
    </nav>
  );
}
export default Navbar;