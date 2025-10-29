// src/components/SubscriptionSection.jsx
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Explorador",
    price: "19,99€",
    frequency: "al mes",
    description: "Ideal para quienes quieren descubrir nuevos cafés",
    features: [
      "1 bolsa (200g) al mes",
      "Origen único rotativo",
      "Notas de cata incluidas",
      "Envío gratuito",
      "Cancela cuando quieras",
    ],
  },
  {
    name: "Apasionado",
    price: "34,99€",
    frequency: "al mes",
    description: "Para los que no pueden quedarse con uno solo",
    features: [
      "2 bolsas (200g cada una) al mes",
      "Mezcla de orígenes y tuestes",
      "Guías detalladas de preparación",
      "Envío gratuito",
      "Atención prioritaria",
      "Cancela cuando quieras",
    ],
    popular: true,
  },
  {
    name: "Conocedor",
    price: "59,99€",
    frequency: "al mes",
    description: "La experiencia definitiva para los amantes del café",
    features: [
      "4 bolsas (200g cada una) al mes",
      "Microlotes exclusivos",
      "Tutoriales en vídeo para preparar café",
      "Envío gratuito",
      "Acceso anticipado a novedades",
      "Asesor personal de café",
      "Cancela cuando quieras",
    ],
  },
];

export function SubscriptionSection() {
  return (
    <section id="subscription" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Encabezado */}
        <div className="text-center mb-12">
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-foreground mb-4">
            Nunca te quedes sin café
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Elige un plan de <span className="font-semibold text-foreground">The Coffee Spot</span> y recibe tus cafés recién tostados
            directamente en casa cada mes.
          </p>
        </div>

        {/* Planes */}
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan) => (
            <Card
              key={plan.name}
              className={`flex flex-col justify-between overflow-hidden transition-all duration-300 rounded-3xl border ${
                plan.popular
                  ? "border-2 border-primary shadow-lg scale-105"
                  : "border-border/50 hover:shadow-xl hover:-translate-y-1"
              }`}
            >
              {/* Etiqueta “Más popular” */}
              {plan.popular && (
                <div className="absolute top-0 right-0 bg-primary text-primary-foreground px-4 py-1 text-sm font-semibold rounded-bl-lg">
                  Más Popular
                </div>
              )}

              {/* Contenido de la tarjeta */}
              <div className="flex flex-col h-full">
                <CardHeader className="text-center pb-8 pt-8">
                  <CardTitle className="font-serif text-2xl mb-2">{plan.name}</CardTitle>
                  <div className="mb-2">
                    <span className="text-4xl font-bold text-foreground">{plan.price}</span>
                    <span className="text-muted-foreground ml-2">{plan.frequency}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{plan.description}</p>
                </CardHeader>

                <CardContent className="flex flex-col justify-between flex-grow">
                  <ul className="space-y-3 mb-6">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Button
                    size="lg"
                    className={`w-full mt-auto transition-all rounded-full ${
                      plan.popular
                        ? "bg-primary text-primary-foreground hover:bg-primary/90"
                        : "bg-muted text-foreground hover:bg-muted/80"
                    }`}
                  >
                    Suscribirse
                  </Button>
                </CardContent>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
