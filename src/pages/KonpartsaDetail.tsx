import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import PageTitle from '../components/PageTitle';

interface KonpartsaData {
  id: string;
  izena: string;
  irudia?: string;
  herriaLabel?: string;
  urtea?: string;
  wikipediaUrl?: string;
}

interface ErraldoiKidea {
  id: string;
  izena: string;
  herria: string;
  konpartsa?: string;
  altuera?: string;
  pisua?: string;
  zerLabel?: string;
  irudia?: string;
}

interface WikidataBinding {
  item: { value: string };
  itemLabel: { value: string };
  zerLabel?: { value: string };
  altuera?: { value: string };
  pisua?: { value: string };
  irudia?: { value: string };
}

export default function KonpartsaDetail() {
  const { id } = useParams();
  const [data, setData] = useState<KonpartsaData | null>(null);
  const [erraldoiak, setErraldoiak] = useState<ErraldoiKidea[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const query = `
        SELECT ?item ?itemLabel ?irudia ?herriaLabel ?urtea ?wikipedia WHERE {
          BIND(wd:${id} AS ?item)
          OPTIONAL { ?item wdt:P18 ?irudia. }
          OPTIONAL { ?item wdt:P131 ?herria. }
          OPTIONAL { ?item wdt:P571 ?urtea. }
          OPTIONAL {
            ?wikipedia schema:about ?item;
              schema:isPartOf <https://eu.wikipedia.org/>.
          }
          SERVICE wikibase:label { bd:serviceParam wikibase:language "[AUTO_LANGUAGE],eu,es,en". }
        }
      `;

      const erraldoiQuery = `
        SELECT ?item ?itemLabel (SAMPLE(?irudia) AS ?irudia) (SAMPLE(?zerLabel) AS ?zerLabel) (SAMPLE(?altuera) AS ?altuera) (SAMPLE(?pisua) AS ?pisua)  WHERE {
          ?item wdt:P361 wd:${id}.
          ?item wdt:P31/wdt:P279* wd:Q340069.
          OPTIONAL { ?item wdt:P18 ?irudia. }
          OPTIONAL { ?item wdt:P180 ?zer. ?zer rdfs:label ?zerLabel. FILTER(LANG(?zerLabel) = "eu") }
          OPTIONAL { ?item wdt:P2048 ?altuera. }
          OPTIONAL { ?item wdt:P2067 ?pisua. }
          SERVICE wikibase:label { bd:serviceParam wikibase:language "[AUTO_LANGUAGE],eu,es,en". }
        }
        GROUP BY ?item ?itemLabel
      `;

      try {
        const [res, eRes] = await Promise.all([
          fetch(
            `https://query.wikidata.org/sparql?query=${encodeURIComponent(query)}&format=json`,
          ),
          fetch(
            `https://query.wikidata.org/sparql?query=${encodeURIComponent(erraldoiQuery)}&format=json`,
          ),
        ]);

        const [json, eJson] = await Promise.all([res.json(), eRes.json()]);
        const b = json.results.bindings[0];

        if (b) {
          setData({
            id: id || '',
            izena: b.itemLabel.value,
            irudia: b.irudia?.value,
            herriaLabel: b.herriaLabel?.value,
            urtea: b.urtea?.value
              ? new Date(b.urtea.value).getFullYear().toString()
              : undefined,
            wikipediaUrl: b.wikipedia?.value,
          });
        }

        const eKideak = eJson.results.bindings.map((k: WikidataBinding) => ({
          id: k.item.value.split('/').pop(),
          izena: k.itemLabel.value,
          zerLabel: k.zerLabel?.value,
          altuera: k.altuera?.value,
          pisua: k.pisua?.value,
          irudia: k.irudia?.value,
        }));
        setErraldoiak(eKideak);
      } catch (error) {
        console.error('Errorea kargatzean:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[600px]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!data)
    return (
      <div className="p-20 text-center text-primary font-headline text-2xl">
        Ez da konpartsa aurkitu.
      </div>
    );

  const uploadUrl = `https://commons.wikimedia.org/wiki/Special:UploadWizard?captionlang=eu&caption=${encodeURIComponent(data.izena)}&categories=Figures_of_giants&wikidataItem=${data.id}`;
  const hasImage = Boolean(data.irudia);

  return (
    <div className="bg-background text-on-surface font-body selection:bg-tertiary-fixed-dim selection:text-tertiary">
      <main className="min-h-screen">
        {/* Hero Section: altuera osoa irudia badago, konpaktua bestela */}
        <section
          className={`relative flex items-end overflow-hidden ${
            hasImage
              ? "min-h-[60vh] bg-primary-container md:min-h-[75vh]"
              : "bg-primary"
          }`}
        >
          {hasImage && (
            <>
              <img
                src={data.irudia}
                alt=""
                className="absolute inset-0 h-full w-full object-cover opacity-80 mix-blend-overlay"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/20 to-transparent"></div>
            </>
          )}
          <div
            className={`relative z-10 w-full text-left ${
              hasImage
                ? "p-5 pb-16 sm:p-8 sm:pb-20 md:p-20"
                : "px-4 pb-10 pt-6 sm:px-6 sm:pb-12 sm:pt-8 md:pb-16 md:pt-10"
            }`}
          >
            <div className="max-w-6xl mx-auto">
              <PageTitle variant="hero" className="mb-6">
                {data.izena}
              </PageTitle>
            </div>
          </div>
        </section>

        {/* Information Section */}
        <section className="relative z-20 -mt-6 px-4 pb-4 sm:px-6 md:-mt-12">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-3">
              <div className="rounded-xl border-l-4 border-primary bg-surface-container-lowest p-5 text-left shadow-sm sm:p-6 lg:p-8">
                <div className="flex flex-col gap-2">
                  <span className="font-label text-xs font-bold text-secondary uppercase tracking-widest">
                    Jatorria
                  </span>
                  <div className="flex items-start gap-3">
                    <span className="material-symbols-outlined shrink-0 text-3xl text-primary">
                      location_on
                    </span>
                    <p className="min-w-0 break-words font-headline text-xl font-bold leading-tight text-on-surface sm:text-2xl">
                      {data.herriaLabel || 'Ezezaguna'}
                    </p>
                  </div>
                </div>
              </div>
              <div className="rounded-xl border-l-4 border-tertiary-fixed-dim bg-surface-container-lowest p-5 text-left shadow-sm sm:p-6 lg:p-8">
                <div className="flex flex-col gap-2">
                  <span className="font-label text-xs font-bold text-secondary uppercase tracking-widest">
                    Sorrera urtea
                  </span>
                  <div className="flex items-start gap-3">
                    <span className="material-symbols-outlined shrink-0 text-3xl text-tertiary-fixed-dim">
                      history_edu
                    </span>
                    <p className="min-w-0 break-words font-headline text-xl font-bold leading-tight text-on-surface sm:text-2xl">
                      {data.urtea || '---'}
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex flex-col justify-center gap-6 rounded-xl bg-surface-container-lowest p-5 text-left shadow-sm sm:col-span-2 sm:p-6 lg:col-span-1 lg:p-8">
                <div className="flex flex-wrap gap-3">
                  <a
                    href={`https://www.wikidata.org/wiki/${data.id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3 py-1.5 bg-white text-primary rounded-md text-[10px] font-bold tracking-widest uppercase hover:bg-primary hover:text-white transition-all no-underline border border-primary/10 shadow-sm"
                  >
                    <img
                      src="https://www.wikidata.org/static/favicon/wikidata.ico"
                      alt=""
                      className="w-3 h-3"
                    />
                    Wikidata
                  </a>
                  {data.wikipediaUrl && (
                    <a
                      href={data.wikipediaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-3 py-1.5 bg-white text-primary rounded-md text-[10px] font-bold tracking-widest uppercase hover:bg-primary hover:text-white transition-all no-underline border border-primary/10 shadow-sm"
                    >
                      <img
                        src="https://eu.wikipedia.org/static/favicon/wikipedia.ico"
                        alt=""
                        className="w-3 h-3"
                      />
                      Wikipedia
                    </a>
                  )}
                </div>

                <a
                  href={uploadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-primary text-on-primary px-6 py-3 rounded-lg font-bold text-xs tracking-widest uppercase hover:bg-amber-600 transition-all no-underline shadow-md active:scale-95"
                >
                  <span className="material-symbols-outlined text-sm">
                    add_a_photo
                  </span>
                  Gehitu argazkia
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Giants List Section */}
        <section className="bg-surface-container-low px-4 py-8 sm:px-6 md:py-8">
          <div className="max-w-6xl mx-auto">
            <header className="mb-10 text-left md:mb-16">
              <PageTitle as="h2" variant="section" accent className="mb-4">
                Erraldoiak
              </PageTitle>
            </header>

            {erraldoiak.length > 0 ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
                {erraldoiak.map((e) => (
                  <Link
                    key={e.id}
                    to={`/erraldoi/${e.id}`}
                    className="group bg-surface-container-lowest overflow-hidden transition-all duration-500 no-underline border border-transparent hover:border-surface-container-highest flex flex-col shadow-sm hover:shadow-md"
                  >
                    <div className="aspect-[3/4] overflow-hidden rounded-sm bg-surface-variant relative">
                      {e.irudia ? (
                        <img
                          className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                          alt={e.izena}
                          src={e.irudia}
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center text-outline-variant gap-4">
                          <span className="material-symbols-outlined text-6xl">
                            person
                          </span>
                          <span className="text-xs font-bold uppercase tracking-widest opacity-50">
                            Irudirik gabe
                          </span>
                        </div>
                      )}
                      <div className="absolute bottom-3 right-3 max-w-[calc(100%-1.5rem)] truncate rounded bg-tertiary-fixed-dim px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-on-tertiary-fixed shadow-sm sm:bottom-4 sm:right-4 sm:max-w-[calc(100%-2rem)]">
                        {e.herria}
                      </div>
                    </div>
                    <div className="p-4 text-left flex flex-col flex-grow sm:p-6">
                      <h3 className="font-headline text-xl font-bold text-primary mb-1 break-words group-hover:text-amber-600 transition-colors sm:text-2xl">
                        {e.izena}
                      </h3>

                      <div className="mt-auto flex gap-6 border-t border-outline-variant/15 pt-4">
                        <div>
                          <span className="block text-[10px] uppercase tracking-widest text-outline mb-1 font-bold">
                            Altuera
                          </span>
                          <span className="text-on-surface font-semibold text-sm">
                            {e.altuera ? `${e.altuera}m` : '---'}
                          </span>
                        </div>
                        <div>
                          <span className="block text-[10px] uppercase tracking-widest text-outline mb-1 font-bold">
                            Pisua
                          </span>
                          <span className="text-on-surface font-semibold text-sm">
                            {e.pisua ? `${e.pisua}kg` : '---'}
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="py-16 text-center text-on-surface-variant italic md:py-20">
                Ez da erraldoiik aurkitu konpartsa honetan.
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
