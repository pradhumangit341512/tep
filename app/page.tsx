import { CateringTeaser } from "@/components/CateringTeaser";
import { CategoryTiles } from "@/components/CategoryTiles";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { Order } from "@/components/Order";
import { Pledge } from "@/components/Pledge";
import { Signature } from "@/components/Signature";
import { Steps } from "@/components/Steps";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Signature />
      <CategoryTiles />
      <Steps />
      <Pledge />
      <CateringTeaser />
      <Order />
    </>
  );
}
