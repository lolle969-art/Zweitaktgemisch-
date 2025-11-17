import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "wouter";
import Layout from "@/components/Layout";
import { mofas, getAllBrands } from "@/data/mixtures";
import { ChevronRight } from "lucide-react";

export default function Collection() {
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);
  const brands = getAllBrands();

  const filteredMofas = selectedBrand
    ? mofas.filter((m) => m.brand === selectedBrand)
    : mofas;

  return (
    <Layout>
      {/* Header */}
      <section className="w-full py-8 md:py-12 bg-gradient-to-b from-primary/10 to-background">
        <div className="container">
          <Link href="/">
            <Button variant="ghost" className="mb-4">
              ← Zurück
            </Button>
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-2">
            Mofa-Sammlung
          </h1>
          <p className="text-lg text-muted-foreground">
            Historische 2-Takt-Mischungen für klassische Mofas
          </p>
        </div>
      </section>

      {/* Brand Filter */}
      <section className="w-full py-8 bg-muted/30 border-b border-border">
        <div className="container">
          <h3 className="text-sm font-medium text-muted-foreground mb-4">
            Nach Hersteller filtern:
          </h3>
          <div className="flex flex-wrap gap-2">
            <Button
              variant={selectedBrand === null ? "default" : "outline"}
              onClick={() => setSelectedBrand(null)}
              size="sm"
            >
              Alle ({mofas.length})
            </Button>
            {brands.map((brand) => (
              <Button
                key={brand}
                variant={selectedBrand === brand ? "default" : "outline"}
                onClick={() => setSelectedBrand(brand)}
                size="sm"
              >
                {brand} ({mofas.filter((m) => m.brand === brand).length})
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Mofas Grid */}
      <section className="w-full py-12 md:py-16">
        <div className="container">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredMofas.map((mofa) => (
              <Link key={mofa.id} href={`/mofa/${mofa.id}`}>
                <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer h-full border-border/50">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-foreground">
                        {mofa.name}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {mofa.brand} • {mofa.year}
                      </p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-primary" />
                  </div>

                  {mofa.description && (
                    <p className="text-sm text-muted-foreground mb-4">
                      {mofa.description}
                    </p>
                  )}

                  <div className="flex flex-wrap gap-2">
                    {mofa.mixtures.map((mixture, idx) => (
                      <span
                        key={idx}
                        className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full"
                      >
                        {mixture.ratio}
                      </span>
                    ))}
                  </div>
                </Card>
              </Link>
            ))}
          </div>

          {filteredMofas.length === 0 && (
            <div className="text-center py-12">
              <p className="text-lg text-muted-foreground">
                Keine Mofas für diese Marke gefunden.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Info Section */}
      <section className="w-full py-12 md:py-16 bg-muted/30">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold mb-4 text-foreground">
              Über die Sammlung
            </h2>
            <p className="text-muted-foreground mb-4">
              Diese Sammlung enthält historische 2-Takt-Mischungsverhältnisse für
              klassische Mofas und Roller aus Europa. Die Daten basieren auf
              Herstellerangaben und Erfahrungswerten von Enthusiasten.
            </p>
            <p className="text-muted-foreground mb-4">
              <strong>Wichtig:</strong> Beachte immer die Angaben des Herstellers
              für dein spezifisches Modell. Die hier angegebenen Werte sind
              Richtwerte und können je nach Motorenzustand und Betriebsbedingungen
              variieren.
            </p>
            <p className="text-sm text-muted-foreground">
              Klicke auf ein Mofa, um detaillierte Informationen und
              Mischungsverhältnisse zu sehen.
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
}
