import { useState } from "react";
import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ReservationForm({ onReserve }) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const cleanEmail = email.trim();
    const atIndex = cleanEmail.indexOf("@");
    const dotAfterAt = cleanEmail.indexOf(".", atIndex);

    if (!cleanEmail || atIndex < 1 || dotAfterAt <= atIndex + 1 || dotAfterAt === cleanEmail.length - 1) {
      setError("Digite seu e-mail para continuar.");
      setSuccess("");
      return;
    }

    onReserve(cleanEmail);
    setEmail("");
    setError("");
    setSuccess("Reserva registrada! Você receberá novidades quando houver disponibilidade.");
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2"><Mail size={18} className="text-emerald-700" /> Reserve seu lugar na leitura</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-3">
          <label htmlFor="reservation-email" className="text-sm text-stone-600 dark:text-stone-300">Seu e-mail</label>
          <Input
            id="reservation-email"
            type="email"
            value={email}
            onChange={(event) => { setEmail(event.target.value); setError(""); setSuccess(""); }}
            placeholder="voce@exemplo.com"
            aria-describedby="reservation-feedback"
          />
          <Button type="submit" className="w-full">Enviar reserva</Button>
          <div id="reservation-feedback" aria-live="polite">
            {error && <p className="text-sm font-medium text-rose-600">{error}</p>}
            {success && <p className="text-sm font-medium text-emerald-700 dark:text-emerald-400">{success}</p>}
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
