import { createContext, useState, useEffect } from "react";
import {
    saveData,
    getData
} from "../data/storage.js"

export const GameContext = createContext();


export default function GameProvider({ children }) {

    const [team, setTeam] = useState([]);

    const [favorites, setFavorites] = useState([]);

    const [notes, setNotes] = useState({});


    const addMonster = (monster) => {
        setTeam(prev => [...prev, monster]);
    };

    useEffect(() => {

        loadFavorites();

        loadNotes();

    }, []);



    async function loadFavorites() {

        const data =
            await getData("favorites");


        if (data) {

            setFavorites(data);

        }

    }

    async function loadNotes() {

        const data =
            await getData("notes");


        if (data) {

            setNotes(data);

        }

    }

    async function toggleFavorite(id) {


        let updated;


        if (favorites.includes(id)) {


            updated =
                favorites.filter(
                    item => item !== id
                );


        } else {


            updated = [
                ...favorites,
                id
            ];


        }


        setFavorites(updated);


        await saveData(
            "favorites",
            updated
        );


    }

    async function saveNote(id, text) {


        const updated = {

            ...notes,

            [id]: text

        };


        setNotes(updated);


        await saveData(
            "notes",
            updated
        );

    }

    async function deleteNote(id) {

        const updated = {
            ...notes
        };


        delete updated[id];


        setNotes(updated);


        await saveData(
            "notes",
            updated
        );

    }


    return (

        <GameContext.Provider

            value={{

                team,
                addMonster,

                favorites,
                toggleFavorite,

                notes,
                saveNote,
                deleteNote

            }}

        >

            {children}

        </GameContext.Provider>

    );

}