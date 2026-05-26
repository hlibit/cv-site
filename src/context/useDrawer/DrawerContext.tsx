import { createContext } from "react";

export interface DrawerContextType {
    isOpen: boolean;
    open: () => void;
    close: () => void;
}

export const DrawerContext = createContext<DrawerContextType>({
    isOpen: false,
    open: () => { },
    close: ()=>{ },
});