import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Link } from "wouter";
import Layout from "@/components/Layout";
import PrintButton from "@/components/PrintButton";
import { calculateOilAmount } from "@/data/mixtures";

export default function Home() {
  const [fuelLiters, setFuelLiters] = useState<number>(5);
  const [selectedRatio, setSelectedRatio] = useState<string>("1:50");

  const ratios = ["1:50", "1:33", "1:25", "1:100"];

  const result = calculateOilAmount(fuelLiters, selectedRatio);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="w-full py-12 md:py-20 bg-gradient-to-b from-blue-100 to-background">
        <div className="container">
          <div className="flex flex-col items-center gap-8">
            {/* Puch Maxi N Cartoon */}
            <div className="flex justify-center">
              <div className="w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden shadow-lg border-4 border-primary/20">
                <img
                  src="/puch_maxi_n.png"
                  alt="Puch Maxi N"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Title */}
            <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-2">
              Zweitaktgemisch
            </h1>
              <p className="text-lg text-muted-foreground">
                Berechne dein perfektes Benzin-Öl-Gemisch
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Calculator Section */}
      <section className="w-full py-12 md:py-16">
        <div className="container">
          <div className="max-w-2xl mx-auto">
            <Card className="p-8 shadow-md border-border/50">
              <h2 className="text-2xl font-bold mb-6 text-foreground">
                Mischungsrechner
              </h2>

              {/* Fuel Input */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-foreground mb-2">
                  Benzinmenge (Liter)
                </label>
                <Input
                  type="number"
                  min="0.1"
                  step="0.1"
                  value={fuelLiters || ""}
                  onChange={(e) => {
                    const val = e.target.value;
                    setFuelLiters(val === "" ? 0 : parseFloat(val));
                  }}
                  className="w-full"
                  placeholder="0.0"
                />
              </div>

              {/* Ratio Selection */}
              <div className="mb-8">
                <label className="block text-sm font-medium text-foreground mb-3">
                  Mischungsverhältnis
                </label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  {ratios.map((ratio) => (
                    <Button
                      key={ratio}
                      variant={selectedRatio === ratio ? "default" : "outline"}
                      onClick={() => setSelectedRatio(ratio)}
                      className="w-full"
                    >
                      {ratio}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Result */}
              <div className="bg-primary/10 rounded-lg p-6 mb-6">
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground mb-2">
                      Benötigtes Öl für {fuelLiters}L Benzin:
                    </p>
                    <p className="text-4xl font-bold text-primary mb-2">
                      {result.oil} ml
                    </p>
                    <p className="text-sm text-muted-foreground">
                      ({result.percentage}% Ölanteil)
                    </p>
                  </div>
                  <PrintButton
                    title="Zweitaktgemisch - Berechnung"
                    content={`<div class="section"><div class="section-title">Eingaben</div><p><strong>Benzinmenge:</strong> ${fuelLiters} Liter</p><p><strong>Mischungsverhältnis:</strong> ${selectedRatio}</p></div><div class="section"><div class="section-title">Ergebnis</div><p><strong>Benötigtes Öl:</strong> ${result.oil} ml</p><p><strong>Ölanteil:</strong> ${result.percentage}%</p></div>`}
                  />
                </div>
              </div>

              {/* Info */}
              <div className="bg-blue-100 rounded-lg p-4 text-sm text-muted-foreground">
                <p className="font-medium text-foreground mb-2">💡 Tipp:</p>
                <p>
                  1:50 ist das Standard-Mischungsverhältnis für moderne Mofas. Für ältere
                  Modelle oder sportliche Fahrweise können 1:33 oder 1:25 verwendet werden.
                </p>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Collection Preview */}
      <section className="w-full py-12 md:py-16 bg-muted/30">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-4 text-foreground">
              Mofa-Sammlung
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Entdecke historische 2-Takt-Mischungen für über 10 klassische Mofas und Roller
            </p>

            <Link href="/collection">
              <Button size="lg" className="w-full md:w-auto">
                Zur vollständigen Sammlung →
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="w-full py-12 md:py-16">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-foreground">Features</h2>

            <div className="grid md:grid-cols-3 gap-6">
              <Card className="p-6 border-border/50">
                <div className="text-3xl mb-3">🧮</div>
                <h3 className="font-bold text-lg mb-2">Schnelle Berechnung</h3>
                <p className="text-sm text-muted-foreground">
                  Berechne sofort die richtige Ölmenge für deine Benzinmenge
                </p>
              </Card>

              <Card className="p-6 border-border/50">
                <div className="text-3xl mb-3">📚</div>
                <h3 className="font-bold text-lg mb-2">Mofa-Datenbank</h3>
                <p className="text-sm text-muted-foreground">
                  Finde die richtigen Mischungsverhältnisse für dein Mofa
                </p>
              </Card>

              <Card className="p-6 border-border/50">
                <div className="text-3xl mb-3">⏰</div>
                <h3 className="font-bold text-lg mb-2">Historische Daten</h3>
                <p className="text-sm text-muted-foreground">
                  Vergleiche alte und neue Mischungsverhältnisse
                </p>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
