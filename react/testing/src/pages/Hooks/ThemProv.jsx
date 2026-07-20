import { createContext } from "react";
import { useContext, useState } from "react";
export const Themecontext = createContext();
function ThemProv({children })
{
    

    const [theme,settheme]=useState("dark")
     const [se,sese]=useState("dark")
    return(
        <>
          <Themecontext.Provider value={{theme,settheme,se}}>
              {children}
          </Themecontext.Provider>
        </>
    )
}

export default ThemProv