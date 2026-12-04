import { useState, useEffect } from 'react';
import { ResumeData } from '../types';

const INITIAL_DATA: ResumeData = {
  personalInfo: {
    fullName: '',
    email: '',
    phone: '',
    location: '',
    website: '',
    linkedin: '',
    summary: '',
  },
  experience: [],
  education: [],
  skills: [],
  projects: [],
  languages: [],
};

function loadResumeData(): ResumeData {
  try {
    if (typeof window === 'undefined') return INITIAL_DATA;

    const saved = window.localStorage.getItem('resume-data');
    if (!saved) return INITIAL_DATA;

    const parsed: unknown = JSON.parse(saved);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return INITIAL_DATA;
    }

    const data = parsed as Partial<ResumeData>;
    return {
      ...INITIAL_DATA,
      ...data,
      personalInfo: {
        ...INITIAL_DATA.personalInfo,
        ...(data.personalInfo && typeof data.personalInfo === 'object'
          ? data.personalInfo
          : {}),
      },
      experience: Array.isArray(data.experience) ? data.experience : [],
      education: Array.isArray(data.education) ? data.education : [],
      skills: Array.isArray(data.skills) ? data.skills : [],
      projects: Array.isArray(data.projects) ? data.projects : [],
      languages: Array.isArray(data.languages) ? data.languages : [],
    };
  } catch {
    // A malformed or inaccessible local-storage value should not prevent the editor from opening.
    return INITIAL_DATA;
  }
}

export function useResume() {
  const [resumeData, setResumeData] = useState<ResumeData>(loadResumeData);

  useEffect(() => {
    try {
      window.localStorage.setItem('resume-data', JSON.stringify(resumeData));
    } catch (error) {
      // Storage can be unavailable or full; keep the in-memory editor usable.
      console.warn('Unable to persist resume data:', error);
    }
  }, [resumeData]);

  const updatePersonalInfo = (info: Partial<ResumeData['personalInfo']>) => {
    setResumeData(prev => ({
      ...prev,
      personalInfo: { ...prev.personalInfo, ...info }
    }));
  };

  const addExperience = () => {
    const newExp = {
      id: crypto.randomUUID(),
      company: '',
      position: '',
      location: '',
      startDate: '',
      endDate: '',
      current: false,
      description: '',
    };
    setResumeData(prev => ({
      ...prev,
      experience: [...prev.experience, newExp]
    }));
  };

  const updateExperience = (id: string, data: Partial<ResumeData['experience'][0]>) => {
    setResumeData(prev => ({
      ...prev,
      experience: prev.experience.map(exp => exp.id === id ? { ...exp, ...data } : exp)
    }));
  };

  const removeExperience = (id: string) => {
    setResumeData(prev => ({
      ...prev,
      experience: prev.experience.filter(exp => exp.id !== id)
    }));
  };

  const addEducation = () => {
    const newEdu = {
      id: crypto.randomUUID(),
      school: '',
      degree: '',
      field: '',
      location: '',
      startDate: '',
      endDate: '',
      current: false,
    };
    setResumeData(prev => ({
      ...prev,
      education: [...prev.education, newEdu]
    }));
  };

  const updateEducation = (id: string, data: Partial<ResumeData['education'][0]>) => {
    setResumeData(prev => ({
      ...prev,
      education: prev.education.map(edu => edu.id === id ? { ...edu, ...data } : edu)
    }));
  };

  const removeEducation = (id: string) => {
    setResumeData(prev => ({
      ...prev,
      education: prev.education.filter(edu => edu.id !== id)
    }));
  };

  const addProject = () => {
    const newProj = {
      id: crypto.randomUUID(),
      name: '',
      description: '',
      link: '',
      technologies: [],
    };
    setResumeData(prev => ({
      ...prev,
      projects: [...prev.projects, newProj]
    }));
  };

  const updateProject = (id: string, data: Partial<ResumeData['projects'][0]>) => {
    setResumeData(prev => ({
      ...prev,
      projects: prev.projects.map(proj => proj.id === id ? { ...proj, ...data } : proj)
    }));
  };

  const removeProject = (id: string) => {
    setResumeData(prev => ({
      ...prev,
      projects: prev.projects.filter(proj => proj.id !== id)
    }));
  };

  const updateSkills = (skills: string[]) => {
    setResumeData(prev => ({ ...prev, skills }));
  };

  const updateLanguages = (languages: string[]) => {
    setResumeData(prev => ({ ...prev, languages }));
  };

  return {
    resumeData,
    updatePersonalInfo,
    addExperience,
    updateExperience,
    removeExperience,
    addEducation,
    updateEducation,
    removeEducation,
    addProject,
    updateProject,
    removeProject,
    updateSkills,
    updateLanguages,
  };
}
