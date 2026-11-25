"use client";

import { LangProvider } from "@/i18n/LangProvider";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { About } from "./sections/About";
import { Clubs } from "./sections/Clubs";
import { Contacts } from "./sections/Contacts";
import { Documents } from "./sections/Documents";
import { Food } from "./sections/Food";
import { Gallery } from "./sections/Gallery";
import { Groups } from "./sections/Groups";
import { Hero } from "./sections/Hero";
import { WhatsAppFloat } from "./WhatsAppFloat";

export function SiteHome() {
  return (
    <LangProvider>
      <Header />
      <main>
        <Hero />
        <About />
        <Groups />
        <Food />
        <Clubs />
        <Gallery />
        <Documents />
        <Contacts />
      </main>
      <Footer />
      <WhatsAppFloat />
    </LangProvider>
  );
}
