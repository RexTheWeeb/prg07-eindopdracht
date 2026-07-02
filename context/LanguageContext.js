import {
    createContext,
    useEffect,
    useState
} from "react";


import {
    saveData,
    getData
} from "../data/storage";


export const LanguageContext =
    createContext();



export default function LanguageProvider({
    children
}) {


    const [language, setLanguage]
        =
        useState("nl");



    useEffect(() => {

        loadLanguage();

    }, []);



    async function loadLanguage() {

        const saved =
            await getData("language");


        if (saved) {

            setLanguage(saved);

        }

    }



    async function changeLanguage(newLanguage) {


        setLanguage(newLanguage);


        await saveData(
            "language",
            newLanguage
        );


    }



    return (

        <LanguageContext.Provider

            value={{
                language,
                changeLanguage
            }}

        >

            {children}

        </LanguageContext.Provider>

    )

}