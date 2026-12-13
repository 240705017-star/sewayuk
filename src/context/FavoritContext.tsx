import { createContext, useContext, useState, ReactNode } from 'react';

type FavoritCtx = {
  ids: string[];
  isFavorit: (id: string) => boolean;
  toggle: (id: string) => void;
};

const FavoritContext = createContext<FavoritCtx>({
  ids: [],
  isFavorit: () => false,
  toggle: () => {},
});

export function FavoritProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useState<string[]>([]);

  const toggle = (id: string) =>
    setIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  return (
    <FavoritContext.Provider value={{ ids, isFavorit: (id) => ids.includes(id), toggle }}>
      {children}
    </FavoritContext.Provider>
  );
}

export const useFavorit = () => useContext(FavoritContext);
