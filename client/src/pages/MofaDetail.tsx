import { useState } from "react";
import { useParams } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Link } from "wouter";
import Layout from "@/components/Layout";
import PrintButton from "@/components/PrintButton";
import { getMofaById, calculateOilAmount } from "@/data/mixtures";
import { AlertCircle } from "lucide-react";

export default function MofaDetail() {
  const { id } = useParams<{ id: string }>();
  const mofa = getMofaById(id || "");
  const [fuelLiters, setFuelLiters] = useState<number>(5);

  if (!mofa) {
    return (
      <Layout>
        <div className="container py-12">
          <Link href="/collection">
            <Button variant="ghost" className="mb-4">
              ← Zurück
            </Button>
          </Link>
          <div className="text-center py-12">
            <p className="text-lg text-muted-foreground">Mofa nicht gefunden.</p>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Header */}
      <section className="w-full py-8 md:py-12 bg-gradient-to-b from-primary/10 to-background">
        <div className="container">
          <Link href="/collection">
            <Button variant="ghost" className="mb-4">
              ← Zurück zur Sammlung
            </Button>
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-2">
            {mofa.name}
          </h1>
          <p className="text-lg text-muted-foreground">
            {mofa.brand} • {mofa.year}
          </p>
          {mofa.description && (
            <p className="text-muted-foreground mt-2">{mofa.description}</p>
          )}
        </div>
      </section>

      {/* Content */}
      <section className="w-full py-12 md:py-16">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl">
            {/* Calculator */}
            <div>
              <Card className="p-6 shadow-md border-border/50">
                <h2 className="text-2xl font-bold mb-6 text-foreground">
                  Mischungsrechner
                </h2>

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

                <div className="space-y-4">
                  {mofa.mixtures.map((mixture, idx) => {
                    const result = calculateOilAmount(fuelLiters, mixture.ratio);
                    return (
                      <Card
                        key={idx}
                        className="p-4 bg-muted/50 border-border/50"
                      >
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <p className="font-bold text-foreground">
                              {mixture.ratio}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {mixture.description}
                            </p>
                          </div>
                          <span
                            className={`px-2 py-1 rounded text-xs font-medium ${
                              mixture.type === "standard"
                                ? "bg-primary/20 text-primary"
                                : mixture.type === "historical"
                                  ? "bg-blue-100 text-blue-700"
                                  : "bg-blue-100 text-blue-700"
                            }`}
                          >
                            {mixture.type === "standard"
                              ? "Standard"
                              : mixture.type === "historical"
                                ? "Historisch"
                                : "Sport"}
                          </span>
                        </div>
                        <p className="text-2xl font-bold text-primary">
                          {result.oil} ml
                        </p>
                        <p className="text-xs text-muted-foreground">
                          für {fuelLiters}L Benzin ({result.percentage}% Öl)
                        </p>
                      </Card>
                    );
                  })}
                </div>

                {mofa.mixtures.length > 0 && (
                  <div className="mt-6">
                    <PrintButton
                      title={`${mofa.name} - Mischungsverhältnisse`}
                      content={`<div class="section"><div class="section-title">Mofa-Informationen</div><p><strong>Modell:</strong> ${mofa.name}</p><p><strong>Hersteller:</strong> ${mofa.brand}</p><p><strong>Baujahr:</strong> ${mofa.year}</p></div><div class="section"><div class="section-title">Mischungsverhältnisse</div>${mofa.mixtures.map((m) => `<p><strong>${m.ratio}:</strong> ${m.oilPerLiter} ml Öl pro Liter Benzin - ${m.description}</p>`).join("")}</div>`}
                    />
                  </div>
                )}
              </Card>
            </div>

            {/* Information */}
            <div>
              <Card className="p-6 shadow-md border-border/50 mb-6">
                <h3 className="text-xl font-bold mb-4 text-foreground">
                  Mischungsverhältnisse
                </h3>
                <div className="space-y-3">
                  {mofa.mixtures.map((mixture, idx) => (
                    <div key={idx} className="pb-3 border-b border-border last:border-0">
                      <p className="font-bold text-foreground">{mixture.ratio}</p>
                      <p className="text-sm text-muted-foreground">
                        {mixture.oilPerLiter} ml Öl pro Liter Benzin
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {mixture.description}
                      </p>
                    </div>
                  ))}
                </div>
              </Card>

              <Card className="p-6 bg-blue-50 border-blue-200 mb-6">
                <div className="flex gap-3">
                  <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-blue-900 mb-2">Wichtige Hinweise</h4>
                    <ul className="text-sm text-blue-800 space-y-1">
                      <li>• Verwende immer hochwertiges 2-Takt-Öl</li>
                      <li>• Mische gründlich vor dem Tanken</li>
                      <li>• Beachte die Herstellerangaben</li>
                      <li>• Zu wenig Öl → Motor-Verschleiß</li>
                      <li>• Zu viel Öl → Zündkerzen-Verschmutzung</li>
                    </ul>
                  </div>
                </div>
              </Card>

              <Link href="/collection">
                <Button variant="outline" className="w-full">
                  Zur Sammlung zurück
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
