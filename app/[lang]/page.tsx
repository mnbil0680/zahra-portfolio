import { Hero } from "@/components/sections/Hero";
import { TheWall } from "@/components/sections/TheWall";
import { AboutTeaser } from "@/components/sections/AboutTeaser";
import { SymbolRow } from "@/components/sections/SymbolRow";
import { ContactStrip } from "@/components/sections/ContactStrip";
import { getDictionary } from "@/content/dictionaries";
import { currentLocale } from "@/lib/locale";

export default async function Home() {
  const lang = await currentLocale();
  const dict = getDictionary(lang);

  return (
    <>
      <Hero />
      <TheWall />
      <AboutTeaser />
      <SymbolRow lang={lang} dict={dict} />
      <ContactStrip />
    </>
  );
}
