import {
    View,
    Text,
    TextInput,
    Button,
    StyleSheet,
    Share
} from "react-native";

import {
    useContext,
    useState,
    useEffect
} from "react";

import {
    GameContext
} from "../context/GameContext.js";

import {
    ThemeContext
} from "../context/ThemeContext.js";

import {
    themes
} from "../data/theme.js";


import { LanguageContext } from "../context/LanguageContext";
import { translations } from "../data/translations";


export default function HotspotDetailScreen({ route }) {


    const hotspot =
        route?.params?.hotspot;



    const { theme } =
        useContext(ThemeContext);

    const { language } = useContext(LanguageContext);

    const text = translations[language];


    const colors =
        themes[theme];



    const {
        favorites,
        toggleFavorite,
        notes,
        saveNote,
        deleteNote

    } =
        useContext(GameContext);



    const [note, setNote] =
        useState("");



    useEffect(() => {


        if (hotspot && notes[hotspot.id]) {

            setNote(
                notes[hotspot.id]
            );

        }


    }, [hotspot]);



    if (!hotspot) {

        return (

            <View

                style={[
                    styles.container,
                    {
                        backgroundColor: colors.background
                    }
                ]}

            >

                <Text

                    style={{
                        color: colors.text,
                        fontSize: 20
                    }}

                >

                    {text.noHotspotSelected}

                </Text>


            </View>

        );

    }



    function save() {


        saveNote(
            hotspot.id,
            note
        );


    }



    async function shareHotspot() {

        try {

            await Share.share({

                message: `
👾 ${text.appTitle}

${text.location}: ${hotspot.name}

${text.favorite}: ${favorites.includes(hotspot.id)
                        ? text.yesFavorite
                        : text.no
                    }

${text.note}: ${note || text.noNote
                    }
`

            });

        } catch (error) {

            console.log(error);

        }

    }




    return (

        <View

            style={[
                styles.container,
                {
                    backgroundColor: colors.background
                }
            ]}

        >


            <Text

                style={[
                    styles.title,
                    {
                        color: colors.text
                    }
                ]}

            >

                {hotspot.name}

            </Text>



            <Text

                style={{
                    color: colors.text
                }}

            >

                {text.monsterLocation}

            </Text>




            <Button

                title={
                    favorites.includes(hotspot.id)
                        ?
                        text.removeFavorite
                        :
                        text.addFavorite
                }


                onPress={() => {

                    toggleFavorite(
                        hotspot.id
                    );

                }}

            />




            <TextInput


                style={[
                    styles.input,
                    {
                        color: colors.text,
                        borderColor: colors.text
                    }
                ]}


                placeholder={text.notePlaceholder}


                placeholderTextColor={
                    colors.text
                }


                value={note}


                onChangeText={setNote}


                multiline


            />




            <Button

                title={text.saveNote}

                onPress={save}

            />



            <Button

                title={text.deleteNote}

                onPress={() => {

                    deleteNote(
                        hotspot.id
                    );


                    setNote("");

                }}

            />



            <Button

                title={text.shareHotspot}

                onPress={shareHotspot}

            />



        </View>

    );

}



const styles = StyleSheet.create({


    container: {

        flex: 1,

        padding: 20,

        justifyContent: "center"

    },


    title: {

        fontSize: 24,

        fontWeight: "bold",

        textAlign: "center",

        marginBottom: 20

    },


    input: {

        borderWidth: 1,

        padding: 10,

        marginVertical: 20,

        height: 120

    }


});