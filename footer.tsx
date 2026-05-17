"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Phone, Mail, MapPin, Clock, Send } from "lucide-react";

const contactInfo = [
  {
    icon: Phone,
    label: "Telefoon",
    value: "+32 123 45 67 89",
    href: "tel:+32123456789",
  },
  {
    icon: Mail,
    label: "Email",
    value: "info@woimmo.be",
    href: "mailto:info@woimmo.be",
  },
  {
    icon: MapPin,
    label: "Adres",
    value: "Bouwstraat 123, 9000 Gent",
    href: "#",
  },
  {
    icon: Clock,
    label: "Openingsuren",
    value: "Ma-Vr: 8:00 - 18:00",
    href: "#",
  },
];

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log(formData);
  };

  return (
    <section id="contact" className="py-24 lg:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Content */}
          <div>
            <p className="text-sm font-medium tracking-widest text-muted-foreground uppercase mb-4">
              Contact
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-foreground text-balance leading-tight">
              Laten we uw project bespreken
            </h2>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              Klaar om uw woning te transformeren? Neem contact met ons op voor
              een vrijblijvende offerte. Ons team staat klaar om al uw vragen te
              beantwoorden.
            </p>

            <div className="mt-10 space-y-6">
              {contactInfo.map((item, index) => (
                <a
                  key={index}
                  href={item.href}
                  className="flex items-center gap-4 group"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary group-hover:bg-accent/10 transition-colors">
                    <item.icon className="h-5 w-5 text-foreground group-hover:text-accent transition-colors" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">{item.label}</p>
                    <p className="font-medium text-foreground group-hover:text-accent transition-colors">
                      {item.value}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="bg-card border border-border rounded-xl p-8 lg:p-10">
            <h3 className="text-xl font-semibold text-foreground mb-6">
              Vraag een gratis offerte aan
            </h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Naam *
                  </label>
                  <Input
                    type="text"
                    placeholder="Uw naam"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    required
                    className="bg-background"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Email *
                  </label>
                  <Input
                    type="email"
                    placeholder="uw@email.be"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    required
                    className="bg-background"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Telefoon
                  </label>
                  <Input
                    type="tel"
                    placeholder="+32 XXX XX XX XX"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    className="bg-background"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Dienst
                  </label>
                  <select
                    value={formData.service}
                    onChange={(e) =>
                      setFormData({ ...formData, service: e.target.value })
                    }
                    className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-xs transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <option value="">Selecteer een dienst</option>
                    <option value="renovatie">Renovatie</option>
                    <option value="dakwerken">Dakwerken</option>
                    <option value="isolatie">Isolatie</option>
                    <option value="zonnepanelen">Zonnepanelen</option>
                    <option value="laadpalen">Laadpalen</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Bericht *
                </label>
                <Textarea
                  placeholder="Vertel ons over uw project..."
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  required
                  rows={5}
                  className="bg-background resize-none"
                />
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
              >
                Verstuur Aanvraag
                <Send className="ml-2 h-4 w-4" />
              </Button>

              <p className="text-xs text-muted-foreground text-center">
                Door dit formulier te versturen gaat u akkoord met ons{" "}
                <a href="#" className="underline hover:text-foreground">
                  privacybeleid
                </a>
                .
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
