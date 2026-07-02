import {
    View,
    Text
} from "react-native";

import {
    useContext
} from "react";

import {
    GameContext
} from "../context/GameContext";

import {
    ThemeContext
} from "../context/ThemeContext.js";

import {
    themes
} from "../data/theme.js";


export default function TeamScreen() {
    const { team } = useContext(GameContext);
    const { theme } = useContext(ThemeContext);
    const colors = themes[theme];

    return (
        <View style={{ flex: 1, backgroundColor: colors.background }}>

            {team.map((monster, index) => (
                <View
                    key={index}
                    style={{
                        padding: 15,
                        margin: 10,
                        borderRadius: 10,
                        backgroundColor: colors.card
                    }}
                >
                    <Text style={{ color: colors.text, fontSize: 18 }}>
                        {monster.name}
                    </Text>

                    <Text style={{ color: colors.text }}>
                        ⚔️ Power: {monster.power ?? "?"}
                    </Text>

                    <Text style={{ color: colors.text }}>
                        ⭐ Rarity: {monster.rarity ?? "unknown"}
                    </Text>

                </View>
            ))}

        </View>
    );
}