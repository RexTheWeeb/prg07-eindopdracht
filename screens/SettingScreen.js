import {
    View,
    Text,
    Button,
    StyleSheet
} from "react-native";

import {
    useContext
} from "react";

import {
    ThemeContext
} from "../context/ThemeContext.js";

import {
    LanguageContext
} from "../context/LanguageContext.js"

import {
    translations
} from "../data/translations.js"

import {
    themes
} from "../data/theme.js"


export default function SettingsScreen() {


    const {
        theme,
        toggleTheme
    }
        =
        useContext(ThemeContext);



    const colors =
        themes[theme];

    const {
        language,
        changeLanguage
    }
        =
        useContext(LanguageContext);


    const text =
        translations[language];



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
                    styles.text,
                    {
                        color: colors.text
                    }
                ]}

            >

                {text.settings}

            </Text>



            <Text

                style={{
                    color: colors.text
                }}

            >

                {text.theme}: {theme}

            </Text>



            <Button

                title={text.changeTheme}

                onPress={toggleTheme}

            />

            <Text
                style={{
                    color: colors.text
                }}
            >
                {text.changeLanguage}
            </Text>


            <Button

                title="Nederlands"

                onPress={() =>
                    changeLanguage("nl")
                }

            />


            <Button

                title="English"

                onPress={() =>
                    changeLanguage("en")
                }

            />


            <Button

                title="Deutsch"

                onPress={() =>
                    changeLanguage("de")
                }

            />



        </View>

    )


}



const styles = StyleSheet.create({

    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center"
    },

    text: {
        fontSize: 24
    }

})