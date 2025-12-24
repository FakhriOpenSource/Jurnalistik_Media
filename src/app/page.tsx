"use client";

import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import AboutStats from '@/components/AboutStats';
import VisionMission from '@/components/VisionMission';
import Divisions from '@/components/Divisions';
import Works from '@/components/Works';
import Team from '@/components/Team';
import Footer from '@/components/Footer';
import { landingData } from '@/data/static';

export default function Home() {
    const data = landingData;

    return (
        <main className="min-h-screen bg-white">
            <Navbar />
            <Hero />
            <AboutStats
                content={data.info.find((i) => i.section === 'about')?.content || ''}
                memberCount={data.members.count || 0}
            />
            <VisionMission
                vision={data.info.find((i) => i.section === 'vision')}
                mission={data.info.find((i) => i.section === 'mission')}
            />
            <Divisions />
            <Works />
            <Team />
            <Footer />
        </main>
    );
}
