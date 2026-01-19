"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, Calendar, Heart, Video } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { useTranslation } from "@/components/language-provider";
import { FadeIn, HoverCard, StaggerContainer, StaggerItem } from "@/components/motion";

export default function Home() {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Navbar />

      <main className="flex-1">
        {/* Modern Gradient Hero Section */}
        <section className="relative pt-32 pb-20 px-6 overflow-hidden">
          {/* Background Blob Animation */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-blue-400/20 rounded-full blur-[120px] -z-10 animate-pulse" />

          <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12">
            {/* Text Content */}
            <div className="flex-1 text-center md:text-left space-y-8 z-10">
              <FadeIn>
                <div className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50/50 backdrop-blur-sm px-4 py-1.5 text-xs font-semibold text-blue-700 shadow-sm">
                  <span className="relative flex h-2 w-2 mr-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                  </span>
                  {t('hero.badge')}
                </div>
              </FadeIn>

              <FadeIn delay={0.1}>
                <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-foreground leading-[1.1]">
                  {t('hero.title.prefix')} <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">{t('hero.title.highlight')}</span> <br /> {t('hero.title.suffix')}
                </h1>
              </FadeIn>

              <FadeIn delay={0.2}>
                <p className="text-xl md:text-2xl text-muted-foreground max-w-lg mx-auto md:mx-0 leading-relaxed">
                  {t('hero.subtitle')}
                </p>
              </FadeIn>

              <FadeIn delay={0.3}>
                <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start pt-4">
                  <Link href="/search">
                    <Button size="lg" className="h-14 px-8 rounded-full gap-2 text-lg shadow-blue-500/20 shadow-xl hover:scale-105 transition-all duration-300 bg-gradient-to-r from-blue-600 to-indigo-600 border-none animate-pulse">
                      {t('hero.cta.find')} <ArrowRight className="h-5 w-5" />
                    </Button>
                  </Link>
                  <Link href="/dashboard">
                    <Button size="lg" variant="outline" className="h-14 px-8 rounded-full text-lg border-2 hover:bg-white/50 backdrop-blur-sm">
                      {t('hero.cta.video')}
                    </Button>
                  </Link>
                  <Link href="/login">
                    <Button size="lg" variant="ghost" className="h-14 px-8 rounded-full text-lg hover:bg-white/50 backdrop-blur-sm">
                      Login / Sign Up
                    </Button>
                  </Link>
                </div>
              </FadeIn>
            </div>

            {/* Floating 3D Elements Mockup */}
            <div className="flex-1 relative w-full h-[400px] hidden md:block">
              <FadeIn delay={0.4} className="relative w-full h-full">
                {/* Central Card */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-80 glass-card rounded-2xl flex flex-col items-center justify-center p-6 space-y-4 animate-[float_6s_ease-in-out_infinite]">
                  <div className="h-20 w-20 bg-blue-100 rounded-full flex items-center justify-center">
                    <Video className="h-10 w-10 text-blue-600" />
                  </div>
                  <div className="text-center">
                    <div className="h-4 w-32 bg-slate-200 rounded mx-auto mb-2" />
                    <div className="h-3 w-20 bg-slate-100 rounded mx-auto" />
                  </div>
                  <div className="flex gap-2 mt-4">
                    <div className="h-8 w-8 rounded-full bg-red-100 flex items-center justify-center"><Heart className="h-4 w-4 text-red-500 fill-current" /></div>
                    <div className="h-8 w-8 rounded-full bg-green-100" />
                    <div className="h-8 w-8 rounded-full bg-yellow-100" />
                  </div>
                </div>

                {/* Floating Badge 1 */}
                <div className="absolute top-10 right-10 glass px-4 py-2 rounded-xl flex items-center gap-3 animate-[float_5s_ease-in-out_infinite_1s]">
                  <div className="h-8 w-8 bg-green-500 rounded-full flex items-center justify-center text-white font-bold">✓</div>
                  <div className="text-sm font-semibold">Appointment Confirmed</div>
                </div>

                {/* Floating Badge 2 */}
                <div className="absolute bottom-10 left-10 glass px-4 py-3 rounded-xl flex items-center gap-3 animate-[float_7s_ease-in-out_infinite_0.5s]">
                  <div className="h-10 w-10 bg-indigo-100 rounded-lg flex items-center justify-center text-indigo-600">
                    <Calendar className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground">Next Visit</div>
                    <div className="text-sm font-bold">Tomorrow, 10:00 AM</div>
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </section>

        {/* Bento Grid Features */}
        <section className="py-24 px-6 relative">
          <div className="absolute inset-0 bg-slate-50/50 -z-20 clip-path-slant" />
          <div className="max-w-6xl mx-auto space-y-12">
            <div className="text-center space-y-4 max-w-2xl mx-auto">
              <h2 className="text-3xl font-bold tracking-tight">Everything you need for better health</h2>
              <p className="text-lg text-muted-foreground">Powerful features wrapped in a simple design.</p>
            </div>

            <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Large Card */}
              <StaggerItem className="md:col-span-2">
                <HoverCard className="glass-card p-8 h-full rounded-3xl flex flex-col md:flex-row items-center gap-8 bg-gradient-to-br from-white/80 to-blue-50/50">
                  <div className="flex-1 space-y-4">
                    <div className="h-14 w-14 bg-blue-600 text-white rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/30">
                      <Calendar className="h-7 w-7" />
                    </div>
                    <h3 className="font-bold text-2xl">{t('feature.booking')}</h3>
                    <p className="text-muted-foreground text-lg leading-relaxed">{t('feature.booking.desc')}</p>
                  </div>
                  <div className="flex-1 w-full min-h-[200px] bg-white rounded-2xl shadow-inner border border-slate-100 relative overflow-hidden group">
                    {/* Abstract UI Mockup */}
                    <div className="absolute inset-4 bg-slate-50 rounded-xl border border-dashed border-slate-200 content-center grid place-items-center group-hover:scale-105 transition-transform duration-500">
                      <span className="text-sm font-medium text-slate-400">Calendar UI Preview</span>
                    </div>
                  </div>
                </HoverCard>
              </StaggerItem>

              {/* Vertical Card */}
              <StaggerItem className="md:col-span-1">
                <HoverCard className="glass-card p-8 h-full rounded-3xl flex flex-col justify-between bg-gradient-to-br from-white/80 to-purple-50/50">
                  <div className="space-y-4">
                    <div className="h-14 w-14 bg-purple-600 text-white rounded-2xl flex items-center justify-center shadow-lg shadow-purple-500/30">
                      <Heart className="h-7 w-7" />
                    </div>
                    <h3 className="font-bold text-2xl">{t('feature.records')}</h3>
                    <p className="text-muted-foreground">{t('feature.records.desc')}</p>
                  </div>
                  <div className="mt-8 h-32 bg-white/50 rounded-2xl border border-white/60 backdrop-blur-sm" />
                </HoverCard>
              </StaggerItem>

              {/* Wide Card */}
              <StaggerItem className="md:col-span-3">
                <HoverCard className="glass-card p-8 rounded-3xl flex flex-col md:flex-row items-center gap-8 bg-gradient-to-br from-white/80 to-green-50/50">
                  <div className="flex-1 order-2 md:order-1 relative h-64 w-full bg-black/5 rounded-2xl overflow-hidden">
                    {/* Video Call Mockup */}
                    <div className="absolute inset-0 bg-zinc-900 flex items-center justify-center">
                      <Video className="h-16 w-16 text-zinc-700" />
                    </div>
                    <div className="absolute bottom-4 right-4 w-24 h-16 bg-zinc-800 rounded-lg border border-zinc-700 shadow-xl" />
                  </div>
                  <div className="flex-1 space-y-4 order-1 md:order-2">
                    <div className="h-14 w-14 bg-green-600 text-white rounded-2xl flex items-center justify-center shadow-lg shadow-green-500/30">
                      <Video className="h-7 w-7" />
                    </div>
                    <h3 className="font-bold text-2xl">{t('feature.telemed')}</h3>
                    <p className="text-muted-foreground text-lg">{t('feature.telemed.desc')}</p>
                    <div className="pt-2">
                      <Button variant="link" className="px-0 text-green-700 font-semibold text-lg">Learn more →</Button>
                    </div>
                  </div>
                </HoverCard>
              </StaggerItem>
            </StaggerContainer>
          </div>
        </section>
      </main>

      <footer className="py-8 px-6 text-center text-sm text-muted-foreground border-t">
        <p>© 2024 HealthBuddy. Built for better health.</p>
      </footer>
    </div>
  );
}

