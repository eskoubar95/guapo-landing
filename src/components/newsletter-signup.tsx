import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { Loader2, CheckCircle2, ArrowRight } from "lucide-react";

interface NewsletterSignupProps {
  onOpenPrivacy: () => void;
}

export function NewsletterSignup({ onOpenPrivacy }: NewsletterSignupProps) {
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    if (!isExiting) return;
    const t = setTimeout(() => {
      setStatus("success");
      setIsExiting(false);
    }, 350);
    return () => clearTimeout(t);
  }, [isExiting]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      setStatus("error");
      setMessage("Indtast venligst din e-mail.");
      return;
    }
    if (!consent) {
      setStatus("error");
      setMessage("Du skal acceptere vilkårene for at tilmelde dig.");
      return;
    }
    setStatus("loading");
    setMessage("");
    try {
      const res = await fetch("/api/newsletter-signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), consent }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setStatus("error");
        setMessage(data.message || "Der opstod en fejl. Prøv igen senere.");
        return;
      }
      setMessage("Tak for din tilmelding! Vi glæder os til at dele nyheder med dig.");
      setEmail("");
      setConsent(false);
      setIsExiting(true);
    } catch {
      setStatus("error");
      setMessage("Der opstod en teknisk fejl. Prøv igen.");
    }
  };

  if (status === "success") {
    return (
      <div className="w-full max-w-lg mx-auto text-center py-6 animate-in fade-in zoom-in-95 duration-500">
        <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6 ring-1 ring-green-200">
          <CheckCircle2 className="w-8 h-8 text-green-600 animate-in zoom-in duration-400" strokeWidth={1.5} />
        </div>
        <h3 className="font-heading text-2xl font-medium text-primary mb-3 tracking-tight">
          Du er på listen!
        </h3>
        <p className="text-muted-foreground text-base leading-relaxed max-w-xs mx-auto font-light">
          Tak for din interesse. Hold øje med din indbakke – vi sender dig snart mere info om lanceringen.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={cn(
        "w-full max-w-lg mx-auto space-y-6 transition-all duration-300",
        isExiting
          ? "animate-out fade-out slide-out-to-top-4 duration-300"
          : "animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200"
      )}
    >
      <div className="space-y-4">
        <div className="relative group">
          <Input
            id="newsletter-email"
            type="email"
            placeholder="din@email.dk"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={status === "loading"}
            required
            autoComplete="email"
            className="h-14 pl-4 pr-32 bg-background border-input transition-all duration-300 focus:ring-2 focus:ring-primary/20 focus:border-primary rounded-xl text-base shadow-sm group-hover:border-primary/50"
          />
          <div className="absolute right-1.5 top-1.5 bottom-1.5">
            <Button
              type="submit"
              disabled={status === "loading"}
              size="sm"
              className="h-full px-6 rounded-lg font-medium text-sm transition-all duration-300 shadow-none hover:translate-x-0.5"
            >
              {status === "loading" ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <span className="flex items-center gap-2">
                  Tilmeld <ArrowRight className="w-3.5 h-3.5" />
                </span>
              )}
            </Button>
          </div>
        </div>

        <div className="flex items-start gap-3 px-1">
          <Checkbox
            id="newsletter-consent"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            disabled={status === "loading"}
            className="mt-1 border-primary/30 data-[state=checked]:bg-primary data-[state=checked]:border-primary transition-all duration-200"
          />
          <Label
            htmlFor="newsletter-consent"
            className="text-sm text-muted-foreground leading-relaxed font-normal cursor-pointer select-none"
          >
            Jeg accepterer at modtage nyhedsbreve fra Guapo. Du kan til enhver tid afmelde dig.{" "}
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                onOpenPrivacy();
              }}
              className="text-primary font-medium hover:underline underline-offset-4 decoration-primary/30 transition-all"
            >
              Læs vilkår
            </button>
            .
          </Label>
        </div>
      </div>

      {message && status === "error" && (
        <div className="p-3 bg-red-50 text-red-600 text-sm rounded-lg border border-red-100 flex items-center gap-2 animate-in fade-in slide-in-from-top-1">
          <span className="w-1.5 h-1.5 rounded-full bg-red-500 shrink-0" />
          {message}
        </div>
      )}
    </form>
  );
}
