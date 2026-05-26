import { useContext } from "react"
import { TipContext, type TipContextType } from "./TipContext"
import { TipProvider } from "./TipProvider";

const useTip = (): TipContextType => useContext(TipContext)

useTip.Provider = TipProvider;

export default useTip