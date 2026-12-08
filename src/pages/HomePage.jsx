import Navbar from "../components/Navbar";
import CardReviews from "../components/CardReviews";
import AddReviews from "../components/BtnAddReviews";

const filters = ["Todos", "Filme", "Série", "Livro", "Jogo"];

function HomePage() {
  const reviews = [
    {
      title: "Matrix",
      author: "@neo",
      category: "Filme",
      date: "há 2 dias",
      content: "Um clássico da ficção científica. Efeitos que envelheceram muito bem e uma história que continua fazendo pensar.",
      rating: 5,
    },
    {
      title: "JavaScript: O Guia Definitivo",
      author: "@devguru",
      category: "Livro",
      date: "há 3 dias",
      content: "Um guia essencial para quem está começando e uma ótima referência para consultar no dia a dia.",
      rating: 4,
    },
    {
      title: "The Last of Us",
      author: "@ellie",
      category: "Jogo",
      date: "há 5 dias",
      content: "Narrativa emocionante, personagens marcantes e uma trilha sonora que fica na cabeça por semanas.",
      rating: 5,
    },
    {
      title: "Breaking Bad",
      author: "@heisenberg",
      category: "Série",
      date: "há 1 semana",
      content: "Roteiro impecável do início ao fim. Poucas séries sustentam a tensão com tanta consistência.",
      rating: 5,
    },
    {
      title: "Até o Último Homem",
      author: "@henrique",
      category: "Filme",
      date: "há 1 semana",
      content: "Boas cenas de ação, mas o enredo é previsível e algumas escolhas de direção soam forçadas.",
      rating: 3,
    },
    {
      title: "Código Limpo",
      author: "@clara.dev",
      category: "Livro",
      date: "há 2 semanas",
      content: "Mudou a forma como eu escrevo e reviso código. Leitura obrigatória para qualquer pessoa de tecnologia.",
      rating: 5,
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-96 bg-gradient-to-b from-emerald-500/10 to-transparent" />
      <Navbar />

      <main className="relative mx-auto max-w-6xl px-6 pb-20 pt-32">
        <header className="mx-auto max-w-2xl text-center">
          <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-1 text-xs font-medium uppercase tracking-widest text-emerald-300">
            Comunidade
          </span>
          <h1 className="mt-6 text-4xl font-bold tracking-tight md:text-5xl">
            Reviews mais <span className="text-emerald-400">recentes</span>
          </h1>
          <p className="mt-4 text-lg text-slate-400">
            Veja o que os outros estão dizendo sobre seus produtos favoritos!
          </p>
          <div className="mt-8">
            <AddReviews />
          </div>
        </header>

        <div className="mt-12 flex flex-wrap justify-center gap-2">
          {filters.map((f, i) => (
            <button
              key={f}
              className={`cursor-pointer rounded-full border px-4 py-1.5 text-sm transition ${
                i === 0
                  ? "border-emerald-400 bg-emerald-400/10 text-emerald-300"
                  : "border-white/10 text-slate-400 hover:border-white/30 hover:text-white"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review) => (
            <CardReviews key={review.title} {...review} />
          ))}
        </div>
      </main>
    </div>
  );
}

export default HomePage;