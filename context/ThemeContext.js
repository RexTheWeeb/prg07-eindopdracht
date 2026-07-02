import {
    createContext,
    useEffect,
    useState
} from "react";

import {
    saveData,
    getData
} from "../data/storage.js";


export const ThemeContext = createContext();



export default function ThemeProvider({ children }) {


    const [theme, setTheme] = useState("light");



    useEffect(() => {

        loadTheme();

    }, []);



    async function loadTheme() {

        const saved =
            await getData("theme");


        if (saved) {

            setTheme(saved);

        }

    }




    async function toggleTheme() {

        const newTheme =
            theme === "light"
                ?
                "dark"
                :
                "light";


        setTheme(newTheme);


        await saveData(
            "theme",
            newTheme
        );

    }



    return (

        <ThemeContext.Provider

            value={{
                theme,
                toggleTheme
            }}

        >

            {children}

        </ThemeContext.Provider>

    )

}