import type React from "react";
import type { IconType } from "react-icons";

//Education
export type EducationData = {
    id: number;
    year: string;
    title: string;
    place: string;
}

export type TechData = {
    title: string;
    imageElement: React.ReactNode;
};

export type SkillsData = {
    soft: Array<string>;
    hard: Array<string>;
};

export type MeData = {
    label: string,
    value: string,
};


export type CVDataMap = {
    education: EducationData[];
    technologies: TechData[];
    skills: SkillsData;
    me: MeData[];
};

interface CVEntity<K extends keyof CVDataMap> {
    title: string,
    description: string,
    data: CVDataMap[K]
}

export type CVEntityMap = {
    [K in CVKey]: CVEntity<K>;
};

export type CVKey = keyof CVDataMap

// Contacts
export type ContactDataKey = "phone" | "mail" | "adress";

export type ContactIconKey = 'FaPhoneAlt' | 'IoMail' | 'FaLocationDot'

export type ContactDataEntity = Record<ContactDataKey, {
    label: string;
    data: string;
    href?: string;
    iconKey: ContactIconKey
}>

export type ContactDataIconsMap = Record<ContactIconKey, IconType>

//Projects
export type ProjectsDataKey = 'pizza' | 'hotel' | 'gym' | 'booking'

export type ProjectLinksType = {
    github: string | null;
    site?: string;
}

export type ProjectsDataEntity = Array<{
    title: string;
    description: string;
    techStack: string,
    links: ProjectLinksType,
    imageUrls: Array<string>,
}>