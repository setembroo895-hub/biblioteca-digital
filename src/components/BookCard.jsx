import { useState } from "react";
import { BookOpen, Clock3, CheckCircle2, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const genreColors = {
  "Fantasia": "from-violet-200 to-indigo-100 text-violet-950",
  "Romance": "from-rose-200 to-orange-100 text-rose-950",
  "Ficção científica": "from-sky-200 to-cyan-100 text-sky-950",
  "Mistério": "from-slate-300 to-stone-200 text-slate-950",
  "Clássico": "from-amber-200 to-yellow-100 text-amber-950",
  "Desenvolvimento": "from-emerald-200 to-lime-100 text-emerald-950",
};

export default function BookCard({ book, isLoaned, onLoan, onCheckAvailability }) {
  const [checking, setChecking] = useState(false);
  const [availabilityMessage, setAvailabilityMessage] = useState("");

  async function handleCheck() {
    setChecking(true);
    setAvailabilityMessage("");
    const result = await onCheckAvailability(book);
    setAvailabilityMessage(result ? "Disponível para empréstimo" : "Indisponível no momento");
    setChecking(false);
  }

  const { title, author, genre, pages, available } = book;

  return (
    <Card className="group overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:shadow-lg">
      <CardContent className="p-4">
        <div className={`mb-4 flex h-40 items-end justify-between rounded-xl bg-gradient-to-br p-4 transition-transform duration-300 group-hover:scale-[1.02] ${genreColors[genre] || "from-emerald-200 to-teal-100 text-emerald-950"}`}>
          <div>
            <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] opacity-70">{genre}</p>
            <p className="max-w-[190px] text-2xl font-black leading-tight">{title.slice(0, 1)}</p>
          </div>
          <BookOpen size={34} strokeWidth={1.5} className="opacity-60" />
        </div>
        <div className="min-h-[92px]">
          <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700 dark:text-emerald-400">{genre}</p>
          <h3 className="mt-1 text-lg font-bold leading-snug text-stone-900 dark:text-white">{title}</h3>
          <p className="mt-1 text-sm text-stone-500 dark:text-stone-400">{author}</p>
        </div>
        <div className="mt-3 flex items-center justify-between border-t border-stone-100 pt-3 text-xs text-stone-500 dark:border-stone-800 dark:text-stone-400">
          <span>{pages} páginas</span>
          <span className={`inline-flex items-center gap-1 ${available ? "text-emerald-700 dark:text-emerald-400" : "text-rose-600"}`}>
            {available ? <CheckCircle2 size={13} /> : <XCircle size={13} />}
            {available ? "Disponível" : "Indisponível"}
          </span>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2">
          <Button size="sm" onClick={() => onLoan(book)} disabled={!available || isLoaned}>
            {isLoaned ? "Emprestado" : "Emprestar"}
          </Button>
          <Button size="sm" variant="outline" onClick={handleCheck} disabled={checking}>
            {checking ? <><Clock3 size={14} /> Consultando...</> : "Consultar"}
          </Button>
        </div>
        {availabilityMessage && (
          <p className="mt-3 rounded-lg bg-stone-100 px-3 py-2 text-xs font-medium text-stone-700 dark:bg-stone-800 dark:text-stone-200" role="status">
            {availabilityMessage}
          </p>
        )}
      </CardContent>
    </Card>
  );
}
