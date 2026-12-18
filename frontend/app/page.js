"use client";

import SplashScreen from "@/components/splashScreen";
import Hero from "@/components/Hero";
import ProductSection from "@/components/ProductSection";
import LocationCTA from "@/components/LocationCTA";
import Fadein from "@/components/animations/fadeIn";
import {useState} from "react";

export default function Home() {

  const [showSplash, setShowSplash] = useState(true);

  return (
    <>
    {showSplash && <SplashScreen onFinish={() => setShowSplash(false)} />}
      <main className="flex flex-col">
        <Hero />
        <Fadein delay={0.2} duration={0.7} direction="up" className="w-full">
        <ProductSection />
        </Fadein>

        <Fadein delay={0.4} duration={0.7} direction="up" className="w-full">
        <LocationCTA />
        </Fadein>
      </main>
    </>
  );
}
