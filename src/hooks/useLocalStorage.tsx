import { useEffect, useState } from "react";

export function useLocalStorage<T>(key: string, initialVal: T | (() => T)) {
  const [value, setValue] = useState<T>(() => {
    const jsonVal = localStorage.getItem(key);
    if (!jsonVal) {
      if (typeof initialVal === "function") return (initialVal as () => T)();
      return initialVal as T;
    } else {
      return JSON.parse(jsonVal);
    }
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [value, key]);

  return [value, setValue] as [T, typeof setValue];
}
