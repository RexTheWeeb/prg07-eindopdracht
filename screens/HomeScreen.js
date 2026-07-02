import { View, Text } from "react-native";

import {
    useContext
} from "react";

import {
    ThemeContext
} from "../context/ThemeContext.js";

import {
    themes
} from "../data/theme.js";

import { LanguageContext } from "../context/LanguageContext";
import { translations } from "../data/translations";

export default function HomeScreen() {

    const { theme } = useContext(ThemeContext);


    const colors = themes[theme];

    const { language } = useContext(LanguageContext);

    const text = translations[language];

    return (
        <View
            style={{
                flex: 1,
                backgroundColor: colors.background,
                justifyContent: "center",
                alignItems: "center"
            }}

        >

            <Text

                style={{
                    color: colors.text
                }}

            >

                {text.appTitle}

            </Text>

        </View>
    );
}