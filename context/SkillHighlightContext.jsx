'use client';

import { useState, useEffect, createContext, useContext } from 'react';
import { SKILL_PROJECT_MAP } from '@/lib/data';

const SkillHighlightContext = createContext({
  highlightedSkill: null,
  setHighlightedSkill: () => {},
  highlightedProjects: [],
});

export function SkillHighlightProvider({ children }) {
  const [highlightedSkill, setHighlightedSkill] = useState(null);
  const [highlightedProjects, setHighlightedProjects] = useState([]);

  useEffect(() => {
    if (!highlightedSkill) {
      setHighlightedProjects([]);
      return;
    }
    setHighlightedProjects(SKILL_PROJECT_MAP[highlightedSkill] || []);
  }, [highlightedSkill]);

  return (
    <SkillHighlightContext.Provider
      value={{ highlightedSkill, setHighlightedSkill, highlightedProjects }}
    >
      {children}
    </SkillHighlightContext.Provider>
  );
}

export function useSkillHighlight() {
  return useContext(SkillHighlightContext);
}
