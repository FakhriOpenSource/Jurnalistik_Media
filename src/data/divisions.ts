import { OFFICIAL_DIVISIONS } from "@/constants/divisions";

export interface Member {
    id: string;
    name: string;
    role: string;
    image: string;
}

export interface Division {
    slug: string;
    name: string;
    description: string; // Short description for card
    longDescription: string; // Detailed description for page
    icon: string; // Keeping icon for backup/mixed usage
    image: string; // Representative image for the division (using a member photo or generic for now)
    members: Member[];
}

export const divisions: Division[] = [
    {
        slug: 'redaksi',
        name: 'Penulis',
        description: 'Lekuk pena yang menyuarakan kebenaran lewat artikel dan berita.',
        longDescription: 'Divisi Redaksi bertanggung jawab atas seluruh konten tulisan yang dipublikasikan oleh JURNALISTIK MEDIA. Anggota divisi ini dilatih untuk peka terhadap isu-isu terkini, melakukan reportase, wawancara, dan menulis berbagai jenis artikel mulai dari berita (news), opini, hingga sastra. Di sini, integritas dan akurasi adalah yang utama.',
        icon: 'PenTool',
        image: '/logo/2.jpg',
        members: [
            { id: 'm1', name: 'Bintang', role: 'Ketua Divisi', image: '/public/image/wajah_bintang.jpeg' },
            { id: 'm2', name: 'Fadli', role: 'Editor', image: '/public/image/wajah_fadli.jpeg' },
        ]
    },
    {
        slug: 'fotografi',
        name: 'Liputan',
        description: 'Merekam momen berharga menjadi kenangan abadi.',
        longDescription: 'Divisi Fotografi bertugas untuk mendokumentasikan setiap kegiatan sekolah dan peristiwa penting lainnya. Tidak hanya sekadar memotret, anggota divisi ini belajar tentang komposisi, pencahayaan, dan teknik editing untuk menghasilkan visual yang bercerita dan artistik.',
        icon: 'Camera',
        image: '/logo/3.jpg',
        members: [
            { id: 'm3', name: 'Ilyas', role: 'Koordinator Lapangan', image: '/image/wajah_ilyas.jpeg' },
            { id: 'm4', name: 'Nandika', role: 'Fotografer Utama', image: '/image/wajah_nandika.jpeg' },
        ]
    },
    {
        slug: 'videografi',
        name: 'Editing',
        description: 'Sinematografi yang menghidupkan cerita visual.',
        longDescription: 'Divisi Videografi berfokus pada pembuatan konten berbasis video, mulai dari liputan acara, film pendek, hingga konten kreatif untuk media sosial. Anggota diajarkan teknik pengambilan gambar, penulisan naskah (scriptwriting), dan video editing (post-production).',
        icon: 'Video',
        image: '/logo/4.jpg',
        members: [
            { id: 'm5', name: 'Salman', role: 'Director', image: '/image/wajah_salman.jpeg' },
            { id: 'm6', name: 'Yuma', role: 'Editor Video', image: '/image/wajah_yuma.jpeg' },
        ]
    },
    {
        slug: 'desain-kreatif',
        name: 'Design & Sosmed',
        description: 'Visualisasi ide melalui desain grafis dan ilustrasi.',
        longDescription: 'Divisi Desain Kreatif adalah ujung tombak visual JURNALISTIK MEDIA. Bertanggung jawab membuat layout majalah, poster kegiatan, feed Instagram, dan aset grafis lainnya. Kreativitas dan pemahaman estetika menjadi kunci utama di divisi ini.',
        icon: 'Palette',
        image: '/logo/1.jpg',
        members: [
            { id: 'm7', name: 'Keizha', role: 'Lead Designer', image: '/image/wajah_keizha.jpeg' },
            { id: 'm8', name: 'Ibrahim', role: 'Illustrator', image: '/image/wajah_ibrahim.jpeg' },
        ]
    }
];
