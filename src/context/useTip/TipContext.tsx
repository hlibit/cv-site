import { createContext } from "react";

export interface TipContextType {
  activeTip: string;
  open: (title: string) => void;
  close: () => void;
}

export const TipContext = createContext<TipContextType>({
  activeTip: "",
  open: () => {},
  close: () => {},
});
