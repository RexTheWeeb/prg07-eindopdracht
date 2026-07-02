import {
    saveData,
    getData
} from "./storage.js";

const API_URL =
    "https://rextheweeb.github.io/hotspotApi/hotspots.json"


export async function getHotspots() {
    try {
        const response =
            await fetch(API_URL);



        const data =
            await response.json();



        await saveData(
            "hotspots",
            data
        );



        return {
            data,
            offline: false
        };



    }

    catch (error) {



        console.log(
            "Geen internet, gebruik lokale data"
        );



        const saved =
            await getData(
                "hotspots"
            );



        return {
            data: saved || [],
            offline: true
        };


    }
}