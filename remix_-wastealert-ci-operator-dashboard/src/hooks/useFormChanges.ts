import { useState, useEffect, useCallback } from 'react';

export function useFormChanges<T extends Record<string, any>>(initialVal: T) {
  const [initial, setInitial] = useState<T>(initialVal);
  const [current, setCurrent] = useState<T>(initialVal);

  useEffect(() => {
    // If the database values change externally, we update our initial tracking
    setInitial(initialVal);
    setCurrent(initialVal);
  }, [initialVal]);

  const updateField = useCallback((key: string, val: any) => {
    setCurrent((prev) => ({ ...prev, [key]: val }));
  }, []);

  const reset = useCallback(() => {
    setCurrent(initial);
  }, [initial]);

  const isDirty = JSON.stringify(initial) !== JSON.stringify(current);

  return {
    initial,
    current,
    setCurrent,
    updateField,
    reset,
    isDirty
  };
}
