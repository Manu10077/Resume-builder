import { create } from 'zustand';

export type Experience = {
  id: string;
  company: string;
  role: string;
  startDate: string;
  endDate: string;
  description: string[];
};

export type Education = {
  id: string;
  school: string;
  degree: string;
  graduationYear: string;
};

export type CustomSection = {
  id: string;
  title: string;
  content: string;
};


type ResumeState = {
  personalInfo: {
    fullName: string;
    jobTitle: string;
    email: string;
    phone: string;
    linkedin: string;
    summary: string;
  };
  experience: Experience[];
  education: Education[];
  skills: string[];
  customSections: CustomSection[];
  theme: 'Classic Serif' | 'Modern Sans';
  
  updatePersonalInfo: (field: string, value: string) => void;
  updateTheme: (theme: 'Classic Serif' | 'Modern Sans') => void;
  
  addExperience: (exp: Experience) => void;
  updateExperience: (id: string, field: string, value: any) => void;
  removeExperience: (id: string) => void;
  polishExperienceBullet: (expId: string, bulletIndex: number) => Promise<void>;
  updateExperienceBullet: (expId: string, bulletIndex: number, value: string) => void;
  addExperienceBullet: (expId: string) => void;
  removeExperienceBullet: (expId: string, bulletIndex: number) => void;

  addEducation: (edu: Education) => void;
  updateEducation: (id: string, field: string, value: string) => void;
  removeEducation: (id: string) => void;

  addSkill: (skill: string) => void;
  removeSkill: (skillIndex: number) => void;

  addCustomSection: (section: CustomSection) => void;
  updateCustomSection: (id: string, field: 'title' | 'content', value: string) => void;
  removeCustomSection: (id: string) => void;
};

const initialPersonalInfo = {
  fullName: 'Alex Johnson',
  jobTitle: 'Senior Frontend Developer',
  email: 'alex.johnson@example.com',
  phone: '(555) 123-4567',
  linkedin: 'linkedin.com/in/alexj',
  summary: 'Passionate and detail-oriented frontend developer with 5+ years of experience building modern web applications, focusing on performance, accessibility, and delightful user experiences.'
};

export const useResumeStore = create<ResumeState>((set) => ({
  personalInfo: initialPersonalInfo,
  theme: 'Modern Sans',
  experience: [
    {
      id: '1',
      company: 'Tech Solutions Inc.',
      role: 'Frontend Developer',
      startDate: 'Jan 2021',
      endDate: 'Present',
      description: [
        'Spearheaded the migration of a legacy monolithic application to a modern React-based micro-frontend architecture.',
        'Improved application load times by 35% through implementation of lazy loading and strategic code splitting.',
      ]
    }
  ],
  education: [
    {
      id: '1',
      school: 'University of Technology',
      degree: 'B.S. Computer Science',
      graduationYear: '2020'
    }
  ],
  skills: ['React', 'TypeScript', 'Tailwind CSS', 'Next.js', 'Node.js'],
  customSections: [],

  updatePersonalInfo: (field, value) => 
    set((state) => ({ personalInfo: { ...state.personalInfo, [field]: value } })),
  
  updateTheme: (theme) => set({ theme }),

  addExperience: (exp) => set((state) => ({ experience: [...state.experience, exp] })),
  updateExperience: (id, field, value) => set((state) => ({
    experience: state.experience.map(exp => exp.id === id ? { ...exp, [field]: value } : exp)
  })),
  removeExperience: (id) => set((state) => ({ experience: state.experience.filter(exp => exp.id !== id) })),
  
  updateExperienceBullet: (expId, bulletIndex, value) => set((state) => ({
    experience: state.experience.map(exp => {
      if (exp.id === expId) {
        const newDesc = [...exp.description];
        newDesc[bulletIndex] = value;
        return { ...exp, description: newDesc };
      }
      return exp;
    })
  })),
  addExperienceBullet: (expId) => set((state) => ({
    experience: state.experience.map(exp => exp.id === expId ? { ...exp, description: [...exp.description, ''] } : exp)
  })),
  removeExperienceBullet: (expId, bulletIndex) => set((state) => ({
    experience: state.experience.map(exp => {
      if (exp.id === expId) {
        const newDesc = [...exp.description];
        newDesc.splice(bulletIndex, 1);
        return { ...exp, description: newDesc };
      }
      return exp;
    })
  })),

  polishExperienceBullet: async (expId, bulletIndex) => {
    // Simulated AI Polish
    return new Promise((resolve) => {
      setTimeout(() => {
        set((state) => ({
          experience: state.experience.map(exp => {
            if (exp.id === expId) {
              const currentText = exp.description[bulletIndex];
              const newDesc = [...exp.description];
              // Simulated AI effect: improve vocabulary and structure
              if (currentText.trim() === '') {
                 newDesc[bulletIndex] = 'Orchestrated successful project deliveries by coordinating cross-functional teams.';
              } else if (!currentText.toLowerCase().includes('successfully') && !currentText.toLowerCase().includes('improved')) {
                 newDesc[bulletIndex] = `Successfully developed and optimized methodologies to ${currentText.toLowerCase()}`;
              } else {
                 newDesc[bulletIndex] = currentText + ' Resulting in measurable business impact and increased user engagement.';
              }
              return { ...exp, description: newDesc };
            }
            return exp;
          })
        }));
        resolve();
      }, 1500); // 1.5s delay to simulate processing
    });
  },

  addEducation: (edu) => set((state) => ({ education: [...state.education, edu] })),
  updateEducation: (id, field, value) => set((state) => ({
    education: state.education.map(edu => edu.id === id ? { ...edu, [field]: value } : edu)
  })),
  removeEducation: (id) => set((state) => ({ education: state.education.filter(edu => edu.id !== id) })),

  addSkill: (skill) => set((state) => ({ skills: [...state.skills, skill] })),
  removeSkill: (skillIndex) => set((state) => ({
    skills: state.skills.filter((_, idx) => idx !== skillIndex)
  })),

  addCustomSection: (section) => set((state) => ({ customSections: [...state.customSections, section] })),
  updateCustomSection: (id, field, value) => set((state) => ({
    customSections: state.customSections.map(sec => sec.id === id ? { ...sec, [field]: value } : sec)
  })),
  removeCustomSection: (id) => set((state) => ({ customSections: state.customSections.filter(sec => sec.id !== id) })),
}));
