import type React from "react";
import { TipContext, type TipContextType } from "./TipContext";
import { useCallback, useMemo, useState, type FC } from "react";

export interface TipProviderProps {
  children: React.ReactNode;
}

export const TipProvider: FC<TipProviderProps> = ({ children }) => {
  const [activeTip, setActiveTip] = useState("");

  const close = () => setActiveTip("");
  const open = (title: string) => setActiveTip(title);

  const value: TipContextType = useMemo(
    () => ({
      activeTip,
      open,
      close,
    }),
    [activeTip, open, close],
  );

  return <TipContext.Provider value={value}>{children}</TipContext.Provider>;
};
