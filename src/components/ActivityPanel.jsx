import { useEffect, useState } from "react";
import { Activity } from "lucide-react";
import { subscribe } from "@/lib/eventBus";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ActivityPanel() {
  const [activities, setActivities] = useState([]);

  useEffect(() => {
    // A inscrição acontece uma vez; o cleanup evita ouvintes duplicados.
    const unsubscribe = subscribe((activity) => {
      setActivities((current) => [activity, ...current].slice(0, 5));
    });
    return unsubscribe;
  }, []);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2"><Activity size={18} className="text-emerald-700" /> Atividade recente</CardTitle>
      </CardHeader>
      <CardContent>
        {activities.length === 0 ? (
          <p className="text-sm text-stone-500 dark:text-stone-400">As ações realizadas aparecerão aqui.</p>
        ) : (
          <ul className="space-y-3">
            {activities.map((item) => (
              <li key={item.id} className="border-l-2 border-emerald-600 pl-3">
                <p className="text-sm font-medium">{item.message}</p>
                <p className="text-xs text-stone-500 dark:text-stone-400">{item.time}</p>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
