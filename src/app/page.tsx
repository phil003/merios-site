import "@/components/home/home.css";
import Hero from "@/components/home/Hero";
import Numbers from "@/components/home/Numbers";
import Translator from "@/components/home/Translator";
import Scan from "@/components/home/Scan";
import Days from "@/components/home/Days";
import Band from "@/components/home/Band";
import LinkSection from "@/components/home/Link";
import Plans from "@/components/home/Plans";
import WhoFor from "@/components/home/WhoFor";
import Private from "@/components/home/Private";
import Learn from "@/components/home/Learn";
import Faq from "@/components/home/Faq";
import Finale from "@/components/home/Finale";
import Footer from "@/components/Footer";
import { WebApplicationSchema, WebSiteSchema } from "@/components/StructuredData";

// Homepage v2 "Open Sky" (Home2 mockup v24, 25/11/2026), two doors since the
// 2.2: "Your watch and your blood, finally readable.", the Apple Watch way in
// and the blood test way in, then the three rings in second place. Metadata for "/" is the root layout's default. JSON-LD:
// Organization comes from the layout; the WebSite entity (site name) and the
// MobileApplication entity are rendered here, the FAQPage entity by <Faq />.
export default function Home() {
  return (
    <>
      <WebSiteSchema />
      <WebApplicationSchema />
      <main className="hv2">
        <Hero />
        <Numbers />
        <Days />
        <Translator />
        <Scan />
        <Band />
        <LinkSection />
        <Plans />
        <WhoFor />
        <Private />
        <Learn />
        <Faq />
        <Finale />
      </main>
      <Footer />
    </>
  );
}
