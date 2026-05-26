import { useContext } from "react"
import { DrawerContext, type DrawerContextType } from "./DrawerContext"
import { DrawerProvider } from "./DrawerProvider";

const useDrawer = (): DrawerContextType => useContext(DrawerContext)

useDrawer.Provider = DrawerProvider;

export default useDrawer