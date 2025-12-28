import React from "react";
import Image from "next/image";

const page = () => {
  return (
    <main className="min-h-screen bg-background text-foreground font-sans selection:bg-black selection:text-white">
      
      {/* =========================================================
          SECTION 1: HERO RECREATION (The "Otis Valen" Design)
          - Uses 'font-cool-hv' for massive text.
          - Uses absolute positioning for the centered card.
         ========================================================= */}
      <section className="min-h-screen w-full relative flex flex-col justify-between py-12 md:py-20 bg-[#F3F4EF] overflow-hidden border-b border-border">
         
         {/* Top Text: OTIS */}
         <div className="w-full px-4 md:px-8 z-0">
            <h1 className="font-cool-hv text-[28vw] leading-[0.75] tracking-tighter text-black select-none">
              OTIS
            </h1>
         </div>

         {/* Center Image (The Card) */}
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] md:w-[400px] aspect-video md:h-[250px] z-10 rotate-[-12deg] hover:rotate-0 transition-transform duration-500 ease-out cursor-pointer group">
            <div className="relative w-full h-full rounded-2xl overflow-hidden border-[6px] border-black shadow-2xl group-hover:scale-105 transition-transform duration-500">
              {/* TODO: Replace src with your actual image path.
                 e.g. "/images/work-items/work-item-1.jpg"
              */}
              <Image 
                 src="/images/work-items/work-item-1.jpg" 
                 alt="Hero Card"
                 fill
                 className="object-cover"
                 priority
              />
            </div>
         </div>

         {/* Bottom Text: VALEN */}
         <div className="w-full px-4 md:px-8 flex justify-end z-0">
            <h1 className="font-cool-hv text-[28vw] leading-[0.75] tracking-tighter text-black text-right select-none">
              VALEN
            </h1>
         </div>

         {/* Footer Details (Absolute Bottom) */}
         <div className="absolute bottom-4 left-0 w-full px-4 md:px-8 flex justify-between items-end font-mono text-[10px] md:text-xs font-bold tracking-widest text-black/60 uppercase pointer-events-none">
            <div className="flex gap-2">
               <span>♻</span>
               <span>℗</span>
               <span>©</span>
            </div>
            <span className="hidden md:block">Pixels by Otis / 2025</span>
            <span>Portfolio Mode: ON</span>
         </div>
      </section>


      {/* =========================================================
          SECTION 2: TYPOGRAPHY SYSTEM SHOWCASE
          - Reference guide for all fonts
         ========================================================= */}
      <div className="p-8 md:p-20 space-y-20 max-w-7xl mx-auto">
        
        <header className="border-b border-border pb-8">
          <h2 className="text-4xl md:text-6xl font-bold mb-4">Typography System</h2>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Below is the complete registry of local fonts loaded into the project.
          </p>
        </header>

        {/* 1. APPLE GARAMOND */}
        <section className="space-y-6">
          <div className="flex items-baseline justify-between border-b border-border pb-2">
            <h3 className="text-2xl font-semibold">Apple Garamond</h3>
            <span className="text-sm font-mono text-muted-foreground">--font-apple</span>
          </div>

          <div className="grid grid-cols-1 gap-8">
            <div className="space-y-2">
              <span className="text-xs font-mono bg-muted px-2 py-1 rounded">font-apple font-light</span>
              <p className="font-apple font-light text-4xl md:text-5xl leading-tight">
                The quick brown fox jumps over the lazy dog
              </p>
            </div>
            <div className="space-y-2">
              <span className="text-xs font-mono bg-muted px-2 py-1 rounded">font-apple</span>
              <p className="font-apple text-4xl md:text-5xl leading-tight">
                The quick brown fox jumps over the lazy dog
              </p>
            </div>
            <div className="space-y-2">
              <span className="text-xs font-mono bg-muted px-2 py-1 rounded">font-apple font-bold</span>
              <p className="font-apple font-bold text-4xl md:text-5xl leading-tight">
                The quick brown fox jumps over the lazy dog
              </p>
            </div>
            
            {/* Italics Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4 border-t border-border/40">
               <div className="space-y-2">
                  <span className="text-xs font-mono bg-muted px-2 py-1 rounded">italic</span>
                  <p className="font-apple italic text-3xl">The quick brown fox jumps over...</p>
               </div>
               <div className="space-y-2">
                  <span className="text-xs font-mono bg-muted px-2 py-1 rounded">font-bold italic</span>
                  <p className="font-apple font-bold italic text-3xl">The quick brown fox jumps over...</p>
               </div>
            </div>
          </div>
        </section>

        {/* 2. COOLVETICA FAMILY */}
        <section className="space-y-8">
          <div className="flex items-baseline justify-between border-b border-border pb-2">
            <h3 className="text-2xl font-semibold">Coolvetica Family</h3>
            <span className="text-sm font-mono text-muted-foreground">Multiple Variables</span>
          </div>

          <div className="space-y-12">
            <div className="space-y-2">
              <span className="text-xs font-mono bg-muted px-2 py-1 rounded">font-cool-rg</span>
              <p className="font-cool-rg text-5xl md:text-7xl leading-none">
                The quick brown fox jumps over the lazy dog
              </p>
            </div>

            <div className="space-y-2">
              <span className="text-xs font-mono bg-muted px-2 py-1 rounded">font-cool-cond</span>
              <p className="font-cool-cond text-6xl md:text-8xl uppercase leading-none tracking-tight">
                The quick brown fox jumps over the lazy dog
              </p>
            </div>

            <div className="space-y-2">
              <span className="text-xs font-mono bg-muted px-2 py-1 rounded">font-cool-cram</span>
              <p className="font-cool-cram text-6xl md:text-8xl uppercase leading-none tracking-tighter">
                The quick brown fox jumps over the lazy dog
              </p>
            </div>

            <div className="space-y-2">
              <span className="text-xs font-mono bg-muted px-2 py-1 rounded">font-cool-hv</span>
              <p className="font-cool-hv text-7xl md:text-9xl uppercase leading-none">
                The quick brown fox jumps over the lazy dog
              </p>
            </div>
          </div>
        </section>

        {/* 3. SYSTEM DEFAULTS */}
        <section className="space-y-6 pb-20">
          <div className="flex items-baseline justify-between border-b border-border pb-2">
            <h3 className="text-2xl font-semibold">System (Geist)</h3>
            <span className="text-sm font-mono text-muted-foreground">Next.js Defaults</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <span className="text-xs font-mono bg-muted px-2 py-1 rounded">font-sans</span>
              <p className="font-sans text-2xl leading-relaxed">
                The quick brown fox jumps over the lazy dog.
              </p>
            </div>
            <div className="space-y-2">
              <span className="text-xs font-mono bg-muted px-2 py-1 rounded">font-mono</span>
              <p className="font-mono text-base p-4 bg-muted/50 rounded-lg">
                The quick brown fox jumps over the lazy dog.
              </p>
            </div>
          </div>
        </section>

      </div>
    </main>
  );
};

export default page;