import { Clock3, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-white dark:border-stone-800 dark:bg-stone-950">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-7 text-sm text-stone-500 dark:text-stone-400 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div>
          <p className="font-bold text-stone-800 dark:text-stone-200">BookVerse</p>
          <p>Conhecimento que aproxima mundos.</p>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row sm:gap-6">
          <span className="flex items-center gap-2"><Clock3 size={15} /> Seg–Sex, 8h às 18h</span>
          <span className="flex items-center gap-2"><MapPin size={15} /> Biblioteca digital</span>
        </div>
      </div>
    </footer>
  );
}
