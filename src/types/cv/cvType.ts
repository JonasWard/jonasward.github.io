export type Info = {
  name: string;
  firstName: string;
  citizenship: string;
  /** the city: all the public cv says about where, the street address is private */
  location: string;
  /** this cv also prints the birth data, when there is any */
  withBirth?: boolean;
  titles: string;
  email: string;
  website: [string, string];
  github: [string, string];
  linkedin: [string, string];
};

/** what is neither in the repo nor on the site, see src/data/cv/privateInfo.ts */
export type PrivateInfo = { telephone?: string; address?: string; address2?: string; birth?: string };

export type Education = {
  name: string;
  place: string;
  date: string;
  description: string;
}[];

export type ExperienceContent = {
  company: string;
  position: string;
  role: string;
  date: string;
  location: string;
  projects: List;
};

export type Experience = ExperienceContent[];

export type SkillContent = {
  header: string;
  subSkills: List;
};

export type ListContent = string | string[];
export type List = { [key: string]: ListContent };
export type NestedList = { [key: string]: List };

export type Skills = SkillContent[];

export type CVData = {
  cvName: string;
  tagline: string[];
  info: Info;
  education: Education;
  experience: Experience;
  skills: Skills;
  extraCurricular: List;
  pipeline?: { [key: string]: string };
};
