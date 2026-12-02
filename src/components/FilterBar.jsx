import { Button } from "@/components/ui/button";

export default function FilterBar({ genres, activeGenre, onSelectGenre }) {
  return (
    <div className="flex flex-wrap gap-2" aria-label="Filtros por gênero">
      {genres.map((genre) => (
        <Button
          key={genre}
          size="sm"
          variant={activeGenre === genre ? "default" : "outline"}
          aria-pressed={activeGenre === genre}
          onClick={() => onSelectGenre(genre)}
        >
          {genre}
        </Button>
      ))}
    </div>
  );
}
