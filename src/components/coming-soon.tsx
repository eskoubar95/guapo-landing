import * as React from "react";
import { useMediaQuery } from "@/hooks/use-media-query";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { NewsletterSignup } from "./newsletter-signup";

export function ComingSoon() {
  const [open, setOpen] = React.useState(false);
  const isDesktop = useMediaQuery("(min-width: 768px)");

  const PrivacyContent = (
    <div className="space-y-6 text-sm text-muted-foreground leading-relaxed max-h-[70vh] overflow-y-auto pr-2">
      <p>
        Vi ved, at privatlivspolitikker kan være tunge at læse. Derfor har vi forsøgt at skrive denne så enkelt som muligt — men uden at springe de juridiske detaljer over, du har krav på at kende.
        Kort sagt: Vi indsamler kun de data, vi reelt har brug for. Vi sælger aldrig dine oplysninger. Og du bestemmer altid selv.
      </p>

      <section>
        <h4 className="font-heading font-semibold text-foreground mb-2">1. Hvem er vi?</h4>
        <p>Den dataansvarlige for dine personoplysninger er:</p>
        <p className="mt-2 font-medium text-foreground">
          Guapo ApS · CVR: 46067444<br />
          Bymuren 139, 3. tv, 2650 Hvidovre<br />
          <a href="mailto:info@guapo.dk" className="text-primary hover:underline">info@guapo.dk</a>
        </p>
        <p className="mt-2">Har du spørgsmål om dine data, er du altid velkommen til at skrive til os på info@guapo.dk. Vi svarer inden for 2 hverdage.</p>
      </section>

      <section>
        <h4 className="font-heading font-semibold text-foreground mb-2">2. Hvad indsamler vi — og hvorfor?</h4>
        <p>Vi indsamler kun oplysninger, der er nødvendige for at drive vores webshop og give dig en god oplevelse. Her er en oversigt:</p>
        <div className="mt-3 space-y-3">
          <div>
            <p className="font-medium text-foreground">Når du handler hos os</p>
            <p>Vi har brug for dit navn, adresse, e-mail og telefonnummer for at behandle din ordre og sende din pakke. Din betaling håndteres direkte af vores betalingsudbydere — vi ser aldrig dine kortoplysninger.</p>
            <p className="mt-1 text-xs opacity-90">Retsgrundlag: Opfyldelse af aftale (GDPR art. 6.1.b) · Retlig forpligtelse (art. 6.1.c)</p>
          </div>
          <div>
            <p className="font-medium text-foreground">Når du tilmelder dig vores nyhedsbrev</p>
            <p>Vi bruger din e-mail til at sende dig nyheder og tilbud. Du tilmelder dig med double opt-in, og du kan afmelde dig igen når som helst — enten via linket i bunden af mailen eller ved at skrive til os.</p>
            <p className="mt-1 text-xs opacity-90">Retsgrundlag: Samtykke (GDPR art. 6.1.a) · Samtykke kan til enhver tid trækkes tilbage</p>
          </div>
          <div>
            <p className="font-medium text-foreground">Når du besøger guapo.dk</p>
            <p>Vi indsamler anonymiserede data om, hvordan folk bruger sitet — hvilke sider der besøges, hvorfra folk kommer osv. Det hjælper os med at forbedre webshoppen. Med dit samtykke bruger vi også cookies til at vise dig relevante annoncer på Meta og TikTok.</p>
            <p className="mt-1 text-xs opacity-90">Retsgrundlag: Legitim interesse (art. 6.1.f) for analyse · Samtykke (art. 6.1.a) for annoncering</p>
          </div>
        </div>
      </section>

      <section>
        <h4 className="font-heading font-semibold text-foreground mb-2">3. Hvem deler vi dine data med?</h4>
        <p>Vi deler kun data med de samarbejdspartnere, der er nødvendige for at drives webshoppen. Her er en fuld oversigt:</p>
        <ul className="mt-3 space-y-2 list-none">
          <li><strong className="text-foreground">GLS og DAO</strong> — Modtager dit navn, adresse og telefonnummer for at levere din pakke.</li>
          <li><strong className="text-foreground">Plunk</strong> — Vores e-mailplatform til ordrebekræftelser og nyhedsbreve. Databehandleraftale er indgået.</li>
          <li><strong className="text-foreground">Stripe / Klarna / MobilePay / Apple Pay / Google Pay</strong> — Behandler din betaling. Guapo ApS gemmer ingen betalingsoplysninger.</li>
          <li><strong className="text-foreground">PostHog</strong> — Anonymiseret analyse af brugeradfærd på guapo.dk. Databehandleraftale er indgået.</li>
          <li><strong className="text-foreground">Google Analytics</strong> — Trafikanalyse. Data kan overføres til USA via EU-godkendte standardkontraktbestemmelser (SCCs).</li>
          <li><strong className="text-foreground">Meta (Facebook/Instagram)</strong> — Annoncering og retargeting — kun hvis du har givet samtykke via cookiebanneret. Data kan overføres til USA via SCCs.</li>
          <li><strong className="text-foreground">TikTok</strong> — Annoncering og retargeting — kun hvis du har givet samtykke via cookiebanneret. Data kan overføres til USA via SCCs.</li>
        </ul>
        <p className="mt-3 font-medium text-foreground">Vi sælger aldrig dine oplysninger til tredjepart.</p>
      </section>

      <section>
        <h4 className="font-heading font-semibold text-foreground mb-2">4. Cookies</h4>
        <p>Vi bruger OpenConsent som vores cookiebanner. Første gang du besøger guapo.dk, vælger du selv hvilke cookies du accepterer. Du kan altid ændre dit valg igen via cookieindstillingerne i bunden af siden.</p>
        <ul className="mt-3 space-y-2">
          <li><strong className="text-foreground">Nødvendige cookies</strong> — Får webshoppen til at fungere — indkøbskurv, login og sikkerhed. Kræver ikke samtykke.</li>
          <li><strong className="text-foreground">Analytiske cookies</strong> — PostHog og Google Analytics — hjælper os med at forstå, hvordan sitet bruges. Kræver samtykke.</li>
          <li><strong className="text-foreground">Markedsføringscookies</strong> — Meta Pixel og TikTok Pixel — bruges til målrettede annoncer. Kræver samtykke.</li>
        </ul>
      </section>

      <section>
        <h4 className="font-heading font-semibold text-foreground mb-2">5. Hvor længe gemmer vi dine data?</h4>
        <ul className="mt-2 space-y-1.5">
          <li><strong className="text-foreground">Ordredata og fakturaer:</strong> 5 år — krav fra Bogføringsloven.</li>
          <li><strong className="text-foreground">Kundeservicekorrespondance:</strong> 3 år fra sagens afslutning.</li>
          <li><strong className="text-foreground">Nyhedsbrev-tilmelding:</strong> Indtil du afmelder dig.</li>
          <li><strong className="text-foreground">Analysedata:</strong> Anonymiseret — typisk 14 måneder (Google Analytics standard).</li>
          <li><strong className="text-foreground">Cookiesamtykke:</strong> 12 måneder.</li>
        </ul>
      </section>

      <section>
        <h4 className="font-heading font-semibold text-foreground mb-2">6. Dine rettigheder</h4>
        <p>Som kunde har du en række rettigheder i henhold til GDPR. Du kan til enhver tid kontakte os på <a href="mailto:info@guapo.dk" className="text-primary hover:underline">info@guapo.dk</a> for at gøre brug af dem:</p>
        <ul className="mt-2 space-y-1 list-disc pl-4">
          <li>Indsigt — få at vide, hvilke oplysninger vi har om dig</li>
          <li>Berigtigelse — få rettet forkerte oplysninger</li>
          <li>Sletning — få slettet dine oplysninger (&quot;retten til at blive glemt&quot;)</li>
          <li>Begrænsning — få begrænset, hvad vi bruger dine data til</li>
          <li>Dataportabilitet — modtage dine data i et maskinlæsbart format</li>
          <li>Indsigelse — protestere mod behandling baseret på legitim interesse</li>
          <li>Tilbagekaldelse af samtykke — til enhver tid og uden konsekvens</li>
        </ul>
        <p className="mt-2">Vi besvarer alle henvendelser inden for 30 dage.</p>
      </section>

      <section>
        <h4 className="font-heading font-semibold text-foreground mb-2">7. Vil du klage?</h4>
        <p>Vi håber altid, vi kan løse en evt. uenighed direkte — skriv til os på info@guapo.dk. Men du har selvfølgelig også ret til at klage til Datatilsynet:</p>
        <p className="mt-2 font-medium text-foreground">
          Datatilsynet · Carl Jacobsens Vej 35, 2500 Valby<br />
          <a href="mailto:dt@datatilsynet.dk" className="text-primary hover:underline">dt@datatilsynet.dk</a> · <a href="https://www.datatilsynet.dk" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">www.datatilsynet.dk</a> · Tlf. 33 19 32 00
        </p>
      </section>

      <section>
        <h4 className="font-heading font-semibold text-foreground mb-2">8. Sikkerhed</h4>
        <p>Vi beskytter dine data med SSL/TLS-kryptering, adgangskontrol og løbende gennemgang af vores systemer. Ved et sikkerhedsbrud anmelder vi det til Datatilsynet inden for 72 timer og kontakter dig direkte, hvis det udgør en reel risiko for dig.</p>
      </section>

      <section>
        <h4 className="font-heading font-semibold text-foreground mb-2">9. Ændringer</h4>
        <p>Opdaterer vi denne politik, lægger vi den nye version på guapo.dk med en ny dato. Ved væsentlige ændringer giver vi dig besked på e-mail.</p>
      </section>

      <p className="text-xs pt-4 border-t border-border">
        Senest opdateret: 10. november 2025
      </p>
    </div>
  );

  return (
    <div className="min-h-screen bg-background flex flex-col font-sans selection:bg-primary/10 selection:text-primary">
      <header className="absolute top-0 left-0 right-0 p-6 flex justify-center">
        {/* Optional header content */}
      </header>

      <main className="flex-1 flex flex-col items-center justify-center px-4 py-12 sm:py-24 relative overflow-hidden">
        {/* Subtle background decoration */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent opacity-50 pointer-events-none" />
        
        <div className="w-full max-w-xl flex flex-col items-center text-center space-y-12 relative z-10 animate-in fade-in zoom-in-95 duration-700">
          <img
            src="/guapo-logo.svg"
            alt="Guapo"
            className="h-16 w-auto sm:h-20 drop-shadow-sm transition-transform hover:scale-105 duration-500"
            width={320}
            height={64}
          />
          
          <div className="space-y-6 max-w-lg mx-auto">
            <h1 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-primary leading-tight">
              Hudpleje uden støj – kun det der virker
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed font-light">
              Hudpleje, nøje udvalgt. Tilmeld dig og vær den første til at vide, hvornår vi åbner dørene.
            </p>
          </div>

          <div className="w-full">
            <NewsletterSignup onOpenPrivacy={() => setOpen(true)} />
          </div>
        </div>
      </main>

      <footer className="py-8 text-center text-sm text-muted-foreground/60 border-t border-border/40">
        <p>&copy; {new Date().getFullYear()} Guapo. Alle rettigheder forbeholdes.</p>
      </footer>

      {isDesktop ? (
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent className="sm:max-w-[36rem] max-h-[90vh] flex flex-col">
            <DialogHeader>
              <DialogTitle>Privatlivspolitik</DialogTitle>
              <DialogDescription>
                Guapo ApS · Gældende fra 10. november 2025
              </DialogDescription>
            </DialogHeader>
            <div className="mt-2 flex-1 min-h-0">
              {PrivacyContent}
            </div>
          </DialogContent>
        </Dialog>
      ) : (
        <Drawer open={open} onOpenChange={setOpen}>
          <DrawerContent>
            <DrawerHeader className="text-left">
              <DrawerTitle>Privatlivspolitik</DrawerTitle>
              <DrawerDescription>
                Guapo ApS · Gældende fra 10. november 2025
              </DrawerDescription>
            </DrawerHeader>
            <div className="px-4 pb-8 flex-1 min-h-0 overflow-hidden flex flex-col">
              {PrivacyContent}
              <DrawerFooter className="pt-4 px-0">
                <DrawerClose asChild>
                  <Button variant="outline">Luk</Button>
                </DrawerClose>
              </DrawerFooter>
            </div>
          </DrawerContent>
        </Drawer>
      )}
    </div>
  );
}
