import { Hero } from "@/components/sections/Hero";
import { AboutTeaser } from "@/components/sections/AboutTeaser";
import { TheWall } from "@/components/sections/TheWall";
import { Achievements } from "@/components/sections/Achievements";

export default function Home() {
  return (
    <>
      <Hero />
      <AboutTeaser />
      <TheWall />
      <Achievements />
    </>
  );
}
