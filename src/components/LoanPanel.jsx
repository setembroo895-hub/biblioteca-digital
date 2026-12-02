import { BookOpenCheck, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function LoanPanel({ loans, onReturn }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2"><BookOpenCheck size={18} className="text-emerald-700" /> Empréstimos ativos</CardTitle>
      </CardHeader>
      <CardContent>
        {loans.length === 0 ? (
          <p className="text-sm text-stone-500 dark:text-stone-400">Você ainda não pegou nenhum livro emprestado.</p>
        ) : (
          <ul className="space-y-3">
            {loans.map((book) => (
              <li key={book.id} className="flex items-center justify-between gap-3 rounded-xl bg-stone-50 p-3 dark:bg-stone-800">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">{book.title}</p>
                  <p className="text-xs text-stone-500 dark:text-stone-400">{book.author}</p>
                </div>
                <Button size="sm" variant="outline" onClick={() => onReturn(book)}>
                  <RotateCcw size={13} /> Devolver
                </Button>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
