export interface Member {
    _id?: string;
    count: number;
    label: string;
}

export interface InfoItem {
    _id?: string;
    section: string;
    title: string;
    content: string;
}

export interface Work {
    _id?: string;
    title: string;
    category: string;
    imageUrl: string;
    author: string;
    date?: string;
    link?: string;
}

export interface TeamMember {
    _id?: string;
    name: string;
    role: string;
    imageUrl: string;
    order: number;
}

export interface Division {
    _id?: string;
    name: string;
    description: string;
    icon: string;
}

export interface LandingPageData {
    members: Member;
    info: InfoItem[];
    works: Work[];
    team: TeamMember[];
    divisions: Division[];
}
