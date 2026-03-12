import React, { createContext, useContext, useState, useEffect } from 'react';
import { Issue, SAMPLE_ISSUES, IssueStatus, DEPARTMENTS, IssueCategory } from '../types';

interface IssueContextType {
  issues: Issue[];
  addIssue: (issue: Omit<Issue, 'id' | 'createdAt'>) => void;
  updateIssueStatus: (id: string, status: IssueStatus) => void;
}

const IssueContext = createContext<IssueContextType | undefined>(undefined);

export function IssueProvider({ children }: { children: React.ReactNode }) {
  const [issues, setIssues] = useState<Issue[]>(() => {
    const saved = localStorage.getItem('civic_issues');
    return saved ? JSON.parse(saved) : SAMPLE_ISSUES;
  });

  useEffect(() => {
    localStorage.setItem('civic_issues', JSON.stringify(issues));
  }, [issues]);

  const addIssue = (newIssueData: Omit<Issue, 'id' | 'createdAt'>) => {
    const newIssue: Issue = {
      ...newIssueData,
      id: `CIV-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: new Date().toISOString(),
    };
    setIssues((prev) => [newIssue, ...prev]);
  };

  const updateIssueStatus = (id: string, status: IssueStatus) => {
    setIssues((prev) =>
      prev.map((issue) => (issue.id === id ? { ...issue, status } : issue))
    );
  };

  return (
    <IssueContext.Provider value={{ issues, addIssue, updateIssueStatus }}>
      {children}
    </IssueContext.Provider>
  );
}

export function useIssues() {
  const context = useContext(IssueContext);
  if (context === undefined) {
    throw new Error('useIssues must be used within an IssueProvider');
  }
  return context;
}
