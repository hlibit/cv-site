import type React from "react"
import { DrawerContext } from "./DrawerContext"
import { useCallback, useMemo, useState, type FC } from "react"

export interface DrawerProviderProps {
    children: React.ReactNode
}

export const DrawerProvider: FC<DrawerProviderProps> = ({ children }) => {
      const [isOpen, setIsOpen] = useState(false);

      const close = useCallback(() => setIsOpen(false), []);
      const open = useCallback(() => setIsOpen(true), []);
    
    const value = useMemo(() => ({
        isOpen,
        open,
        close
    }), [isOpen, open, close])

    return <DrawerContext.Provider value={value}>
            {children}
    </DrawerContext.Provider>
    
}