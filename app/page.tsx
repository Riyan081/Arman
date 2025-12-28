import Hero from "@/components/Home/Hero";
import BottomText from "@/components/Home/BottomText";
import Image from "next/image";

import FeaturedWorkz from "@/components/Home/FeaturedWorkz";
import ContactCta from "@/components/Home/ContactCta";

import Footer from "@/components/Home/Footer";
import { Contact } from "lucide-react";

export default function Home() {
     


  return (
    <main className="min-h-screen">
      {/* Hero with background image behind text */}
      <section className="relative h-screen w-full">
        <Image src="/images/hero/final2.jpg" alt="Background" fill className="object-cover" priority />

        {/* dark overlay to improve text contrast */}
        {/* <div className="absolute inset-0 bg-black/40 z-10" /> */}

        {/* text on top of the image */}
        <div className="absolute left-0 right-0 bottom-15 h-20 z-20 flex text-white px-6 overflow-y-hidden">
          <BottomText />
          </div>
         
      </section>
      
        <Hero />
        
        <FeaturedWorkz />
<ContactCta/>
<Footer/>
        
     

     
     
    </main>
  );
}
