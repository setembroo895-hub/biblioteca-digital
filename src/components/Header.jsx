import { BookOpen, Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Header({ loanCount, darkMode, onToggleTheme }) {
  return (
    <header className="border-b border-stone-200 bg-white/90 dark:border-stone-800 dark:bg-stone-950/90">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-800 text-white">
            <BookOpen size={22} />
          </div>
          <div>
            <p className="text-lg font-black tracking-tight text-stone-900 dark:text-white">BookVerse</p>
            <p className="hidden text-xs text-stone-500 sm:inline">Um universo de histórias para descobrir</p>
          </div>
        </div>
        <div className="flex items-center gap-2 sm:gap-4">
          <span className="rounded-full bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-900 dark:bg-emerald-950 dark:text-emerald-100 sm:text-sm">
            {`Empréstimos (${loanCount})`}
          </span>
          <Button variant="outline" size="icon" onClick={onToggleTheme} aria-label="Alternar tema">
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </Button>
        </div>
      </div>
    </header>
  );
}
