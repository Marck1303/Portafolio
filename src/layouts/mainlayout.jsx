import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { Outlet } from "react-router";
import CodeRain from "../components/FloatingKeywords";
import FloatingKeywords from "../components/FloatingKeywords";
import FloatingBits from "../components/FloatingBits";
import RadarPulse from "../components/RadarPulse";

export default function MainLayout() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950">
      <FloatingKeywords />
      <FloatingBits />
      <RadarPulse />

      <div className="relative z-10 flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow flex flex-col gap-10">
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  );
}
