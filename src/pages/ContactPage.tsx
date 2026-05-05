import Contact from "@/sections/Contact";
import FAQ from "@/sections/FAQ";

export default function ContactPage() {
  return (
    <main className="bg-charcoal">
      <section className="border-b border-border bg-card py-16 sm:py-20 bg-charcoal">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <p className="text-white font-bold uppercase tracking-wider text-xs">
            Contact
          </p>
          <h1 className="mt-2 font-display text-4xl sm:text-6xl text-white">
            Let's Talk Materials.
          </h1>
          <p className="mt-4 max-w-xl text-muted-foreground">
            WhatsApp is the fastest way to reach us. Drop a message, we
            typically respond in minutes.
          </p>
        </div>
      </section>
      <Contact/>
      <FAQ/>
    </main>
  );
}
