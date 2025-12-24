import Image from "next/image"

const page = () => {
  return (
     <main className="min-h-screen p-8 bg-slate-50 text-slate-900">
      <section className="max-w-4xl mx-auto space-y-8">
        <h1 className="text-4xl font-bold">Font Showcase</h1>

        <article className="space-y-4 p-4 border rounded-lg bg-white">
          <h2 className="text-2xl font-semibold">AppleGaramond (default)</h2>
          <p className="font-apple text-lg">This paragraph uses the AppleGaramond family (regular / default).</p>
          <p className="font-apple text-lg">
            Light: <span style={{ fontWeight: 300 }}>The quick brown fox (300)</span>
          </p>
          <p className="font-apple text-lg">
            Regular: <span style={{ fontWeight: 400 }}>The quick brown fox (400)</span>
          </p>
          <p className="font-apple text-lg italic">
            Italic: <span style={{ fontStyle: "italic" }}>The quick brown fox (italic)</span>
          </p>
          <p className="font-apple text-lg">
            Bold: <strong>The quick brown fox (700)</strong>
          </p>
        </article>

        <article className="space-y-4 p-4 border rounded-lg bg-white">
          <h2 className="text-2xl font-semibold">Coolvetica Variants</h2>
          <p className="font-cool text-lg">Default Coolvetica (rg): The quick brown fox t</p>
          <p className="font-cool text-lg italic">Coolvetica Italic (rg it): The quick brown fox</p>
          <p className="font-cool-condensed text-lg">Coolvetica Condensed: The quick brown fox</p>
          <p className="font-cool-cram text-lg">Coolvetica Cram: The quick brown fox</p>
          <p className="font-cool-heavy text-lg">Coolvetica Heavy: The quick brown fox</p>
        </article>

        <article className="space-y-4 p-4 border rounded-lg bg-white">
          <h2 className="text-2xl font-semibold">Google / System Fonts</h2>
          <p className="text-lg">Geist (from next/font/google) is available via the body variable — use it as your UI font.</p>
        
        </article>

        <article className="space-y-2 p-4 border rounded-lg bg-white">
          <h2 className="text-2xl font-semibold">Quick image test (from public)</h2>
          <div className="h-48 w-full relative bg-gray-100 rounded overflow-hidden">
            <Image src="/whatapp.png" alt="WhatsApp" fill style={{ objectFit: 'contain' }} />
          </div>
        </article>
      </section>
    </main>
  )
}

export default page