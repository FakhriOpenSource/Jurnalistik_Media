export default function Footer() {
    return (
        <footer className="bg-dark text-white py-16">
            <div className="container mx-auto px-6">
                <div className="grid md:grid-cols-4 gap-12 mb-12">
                    <div className="col-span-1 md:col-span-2">
                        <h2 className="text-3xl font-bold text-white mb-6">JURNALISTIK MEDIA</h2>
                        <p className="text-gray-400 leading-relaxed max-w-md mb-6">
                            Media komunikasi dan informasi sekolah yang mengedepankan integritas, kreativitas, dan inovasi.
                        </p>
                        <div className="flex gap-4">
                            {/* Social Icons Placeholder */}
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary transition-colors cursor-pointer text-white">
                                    <span className="text-sm">So</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h3 className="text-lg font-bold text-white mb-6">Menu</h3>
                        <ul className="space-y-4 text-gray-400">
                            <li><a href="#about" className="hover:text-primary transition-colors">Tentang Kami</a></li>
                            <li><a href="#divisions" className="hover:text-primary transition-colors">Divisi</a></li>
                            <li><a href="#works" className="hover:text-primary transition-colors">Karya</a></li>
                            <li><a href="#contact" className="hover:text-primary transition-colors">Kontak</a></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-lg font-bold text-white mb-6">Kontak</h3>
                        <ul className="space-y-4 text-gray-400">
                            <li>Sekolah Menengah Kejuruan</li>
                            <li>Jl. Industri No.KM 4, Babakancikao, Kec. Babakancikao, Kabupaten Purwakarta, Jawa Barat 411513</li>
                            <li>MUHAMMAD FAKHRI</li>
                            <li>(021) 123-4567</li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
                    &copy; {new Date().getFullYear()} JURNALISTIK MEDIA. All rights reserved. Built with ❤️ by MUHAMMAD FAKHRI.
                </div>
            </div>
        </footer>
    );
}
