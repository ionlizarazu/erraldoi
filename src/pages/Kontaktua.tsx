import PageTitle from "../components/PageTitle";

export default function Kontaktua() {
  return (
    <div className="bg-background text-on-surface font-body selection:bg-tertiary-fixed-dim selection:text-on-tertiary-fixed">
      <main className="pb-24 px-6 md:px-12 max-w-screen-2xl mx-auto">
        <header className="mb-20 ml-[5%] pt-12 text-left">
          <PageTitle accent className="mb-6">
            Kontaktua
          </PageTitle>
          <p className="text-on-surface-variant text-lg leading-relaxed font-light italic mb-2">
            Lagundu proiektua osatzen.
          </p>
          <p className="text-outline text-xs uppercase tracking-widest font-bold mb-8">
            Jasotako informazio guztia Wikipedia, Wikidata eta Wikimedia Commons
            proiektuak osatzeko izango da.
          </p>
        </header>
        <div className="mb-20 ml-[5%] text-left flex gap-6 sm:flex-row flex-col">
          <a
            className="bg-tertiary-fixed-dim text-on-tertiary-fixed px-6 py-3 rounded  font-bold uppercase shadow-sm"
            href="mailto:info@erraldoi.eus?subject=Konpartsa informazioa&body=Konpartsa izena:%0AHerria:%0ASorrera urtea:%0A"
          >
            Konpartsa baten informazioa bidali
          </a>
          <a
            className="bg-tertiary-fixed-dim text-on-tertiary-fixed px-6 py-3 rounded  font-bold uppercase shadow-sm"
            href="mailto:info@erraldoi.eus?subject=Erraldoi informazioa&body=Erraldoi izena:%0AHerria:%0AKonpartsa:%0ASorrera urtea:%0AAltuera:%0APisua:%0AIrudikatzen duen pertsona(ia):%0AEgilea:%0A"
          >
            Erraldoi baten informazioa bidali
          </a>
        </div>
      </main>
    </div>
  );
}
