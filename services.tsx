import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop')",
        }}
      >
        <div className="absolute inset-0 bg-foreground/70" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-24 lg:px-8 text-center">
        <p className="text-sm font-medium tracking-widest text-background/70 uppercase mb-6">
          Premium Bouwbedrijf in België
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-medium tracking-tight text-background text-balance leading-tight">
          Vakmanschap ontmoet
          <br />
          <span className="italic">uitmuntend design</span>
        </h1>
        <p className="mt-8 text-lg text-background/80 max-w-2xl mx-auto leading-relaxed">
          Transformeer uw woning met WOIMMO&apos;s deskundige renovatie, dakwerken,
          isolatie, zonnepanelen en laadpaalinstallaties.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            size="lg"
            className="bg-background text-foreground hover:bg-background/90 group"
            asChild
          >
            <Link href="#contact">
              Start Uw Project
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-background/30 text-background hover:bg-background/10 hover:text-background"
            asChild
          >
            <Link href="#projects">Bekijk Projecten</Link>
          </Button>
        </div>

        {/* Trust indicators */}
        <div className="mt-20 flex flex-wrap items-center justify-center gap-8 text-background/60">
          <div className="text-center">
            <p className="text-3xl font-serif font-semibold text-background">15+</p>
            <p className="text-sm mt-1">Jaar Ervaring</p>
          </div>
          <div className="hidden sm:block h-8 w-px bg-background/20" />
          <div className="text-center">
            <p className="text-3xl font-serif font-semibold text-background">500+</p>
            <p className="text-sm mt-1">Voltooide Projecten</p>
          </div>
          <div className="hidden sm:block h-8 w-px bg-background/20" />
          <div className="text-center">
            <p className="text-3xl font-serif font-semibold text-background">100%</p>
            <p className="text-sm mt-1">Klanttevredenheid</p>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <div className="w-6 h-10 border-2 border-background/30 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-background/60 rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
}
