"use client";

import TeamCard from './TeamCard';

export default function Team() {
    // Exactly 3 members as requested: Chairman, Vice Chairman, Advisor
    const teamMembers = [
        {
            name: "Fahri",
            role: "Ketua",
            imageUrl: "/image/wajah_fahri.png", // verified public path
            description: "Memimpin dengan visi untuk kemajuan jurnalistik sekolah."
        },
        {
            name: "Miss Ika",
            role: "Pembina",
            imageUrl: "/image/wajah_miss_ika.jpeg", // verified public path
            description: "Membimbing generasi muda menjadi jurnalis beretika."
        },
        {
            name: "Dava",
            role: "Wakil Ketua",
            imageUrl: "/image/wajah_dava.jpeg", // verified public path
            description: "Sinergi dan kolaborasi adalah kunci kesuksesan."
        }
    ];

    return (
        <section id="team" className="py-24 bg-white">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Pengurus Inti</h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        Pilar utama kepemimpinan dan pembinaan JURNALISTIK MEDIA.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-4 md:px-12">
                    {teamMembers.map((member, index) => (
                        <TeamCard
                            key={member.name}
                            {...member}
                            delay={index * 0.2}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
