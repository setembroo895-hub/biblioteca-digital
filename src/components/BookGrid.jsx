import BookCard from "@/components/BookCard";

export default function BookGrid({ books, loans, onLoan, onCheckAvailability }) {
  if (books.length === 0) {
    return <p className="rounded-2xl border border-dashed border-stone-300 p-10 text-center text-stone-500 dark:border-stone-700">Nenhum livro encontrado nesse gênero.</p>;
  }

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3">
      {books.map((book) => (
        <BookCard
          key={book.id}
          book={book}
          isLoaned={loans.some((loan) => loan.id === book.id)}
          onLoan={onLoan}
          onCheckAvailability={onCheckAvailability}
        />
      ))}
    </div>
  );
}
