import { useContext } from "react"
import {Themecontext} from "./ThemProv"

function ThemChild()
{
      const { theme, settheme ,se} = useContext(Themecontext);
    return(
        <>
          {theme}{se}
        </>
    )
}

export default ThemChild