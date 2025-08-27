import { useState, useEffect } from 'react';
import { Layout } from 'react-grid-layout';

interface UseLayoutPersistenceProps {
  storageKey: string;
  defaultLayouts: { [key: string]: Layout[] };
}

export const useLayoutPersistence = ({ storageKey, defaultLayouts }: UseLayoutPersistenceProps) => {
  const [layouts, setLayouts] = useState<{ [key: string]: Layout[] }>(defaultLayouts);

  // Load layouts from localStorage on mount
  useEffect(() => {
    try {
      const savedLayouts = localStorage.getItem(storageKey);
      if (savedLayouts) {
        const parsedLayouts = JSON.parse(savedLayouts);
        setLayouts(parsedLayouts);
      }
    } catch (error) {
      console.error('Error loading layouts from localStorage:', error);
    }
  }, [storageKey]);

  // Save layouts to localStorage
  const saveLayouts = (newLayouts: { [key: string]: Layout[] }) => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(newLayouts));
      setLayouts(newLayouts);
    } catch (error) {
      console.error('Error saving layouts to localStorage:', error);
    }
  };

  // Reset layouts to default
  const resetLayouts = () => {
    try {
      localStorage.removeItem(storageKey);
      setLayouts(defaultLayouts);
    } catch (error) {
      console.error('Error resetting layouts:', error);
    }
  };

  return {
    layouts,
    saveLayouts,
    resetLayouts,
  };
};