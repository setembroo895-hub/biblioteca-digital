import { useMemo, useState } from "react";
import { Search, Sparkles } from "lucide-react";
import Header from "@/components/Header";
import FilterBar from "@/components/FilterBar";
import BookGrid from "@/components/BookGrid";
import LoanPanel from "@/components/LoanPanel";
import ReservationForm from "@/components/ReservationForm";
import ActivityPanel from "@/components/ActivityPanel";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { books, genres } from "@/data/books";
import { emit } from "@/lib/eventBus";

function publishActivity(message) {
  emit({ id: `${Date.now()}-${Math.random()}`, message, time: new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }) });
}

export default function App() {
  const [activeGenre, setActiveGenre] = useState("Todos");
  const [loans, setLoans] = useState([]);
  const [darkMode, setDarkMode] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const filteredBooks = useMemo(() => books.filter((book) => {
    const matchesGenre = activeGenre === "Todos" || book.genre === activeGenre;
    const normalizedSearch = searchTerm.trim().toLocaleLowerCase("pt-BR");
    const matchesSearch = !normalizedSearch || `${book.title} ${book.author}`.toLocaleLowerCase("pt-BR").includes(normalizedSearch);
    return matchesGenre && matchesSearch;
  }), [activeGenre, searchTerm]);

  function handleGenreChange(genre) {
    setActiveGenre(genre);
    publishActivity(`Filtro aplicado: ${genre}`);
  }

  function handleLoan(book) {
    if (!book.available || loans.some((loan) => loan.id === book.id)) return;
    setLoans((current) => [...current, book]);
    publishActivity(`Livro emprestado: ${book.title}`);
  }

  function handleReturn(book) {
    setLoans((current) => current.filter((loan) => loan.id !== book.id));
    publishActivity(`Livro devolvido: ${book.title}`);
  }

  function handleReserve(email) {
    publishActivity(`Reserva enviada para ${email}`);
  }

  function checkAvailability(book) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const isAvailable = book.available && !loans.some((loan) => loan.id === book.id);
        publishActivity(`Consulta concluída: ${book.title}`);
        resolve(isAvailable);
      }, 1200);
    });
  }

  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="min-h-screen bg-[#f7f5f0] text-stone-800 transition-colors dark:bg-stone-950 dark:text-stone-100">
        <Header loanCount={loans.length} darkMode={darkMode} onToggleTheme={() => setDarkMode((current) => !current)} />
        <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
          <section className="mb-9 overflow-hidden rounded-3xl bg-emerald-900 px-6 py-8 text-white sm:px-10 sm:py-10">
            <div className="max-w-2xl">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-emerald-100"><Sparkles size={14} /> Sua próxima história começa aqui</div>
              <h1 className="text-3xl font-black tracking-tight sm:text-4xl">Explore. Descubra. Leia.</h1>
              <p className="mt-3 max-w-xl text-sm leading-6 text-emerald-100 sm:text-base">Encontre seu próximo livro favorito em nosso catálogo. Escolha um gênero, consulte a disponibilidade e comece uma nova jornada.</p>
              <p className="mt-5 text-sm font-semibold text-emerald-100">{books.length} livros · {genres.length - 1} gêneros</p>
            </div>
          </section>

          <section className="mb-8 space-y-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-700 dark:text-emerald-400">Acervo</p>
                <h2 className="mt-1 text-2xl font-black tracking-tight">Encontre sua leitura</h2>
              </div>
              <div className="relative w-full sm:max-w-xs">
                <Search size={17} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
                <input
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                  placeholder="Buscar título ou autor..."
                  aria-label="Buscar título ou autor"
                  className="h-11 w-full rounded-xl border border-stone-300 bg-white pl-10 pr-3 text-sm outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/30 dark:border-stone-700 dark:bg-stone-900"
                />
              </div>
            </div>
            <FilterBar genres={genres} activeGenre={activeGenre} onSelectGenre={handleGenreChange} />
            <p className="text-xs text-stone-500 dark:text-stone-400">Exibindo {filteredBooks.length} de {books.length} livros</p>
          </section>

          <section className="mb-10">
            <BookGrid books={filteredBooks} loans={loans} onLoan={handleLoan} onCheckAvailability={checkAvailability} />
          </section>

          <section className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            <LoanPanel loans={loans} onReturn={handleReturn} />
            <ReservationForm onReserve={handleReserve} />
            <ActivityPanel />
          </section>
          <div className="mt-6 flex justify-end">
            <Button variant="ghost" size="sm" onClick={() => { setSearchTerm(""); setActiveGenre("Todos"); }}>
              Limpar filtros
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    </div>
  );
}
