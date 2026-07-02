import { View, Text, Modal, Button } from "react-native";
import { useContext } from "react";

import { LanguageContext } from "../context/LanguageContext";

import { translations } from "../data/translations";

export default function EncounterModal({
    visible,
    monster,
    close,
    onResult,
    onRecruit
}) {

    const { language } = useContext(LanguageContext);

    const text = translations[language];

    if (!visible || !monster) return null;

    function fight() {
        const win = Math.random() < 0.7;

        alert(
            win
                ? `${monster.name} ${text.defeated}`
                : `${monster.name} ${text.escaped}`
        );

        onResult?.(win);
        close();
    }

    function recruit() {
        alert(`${monster.name} ${text.recruited}`);

        onRecruit?.(monster);

        close();
    }

    return (
        <Modal visible={visible} transparent animationType="fade">
            <View style={{
                flex: 1,
                justifyContent: "center",
                alignItems: "center",
                backgroundColor: "rgba(0,0,0,0.5)"
            }}>
                <View style={{
                    backgroundColor: "white",
                    padding: 20,
                    width: "80%"
                }}>

                    <Text>{text.wildMonster} {monster.name}</Text>

                    <Button title={text.fight} onPress={fight} />

                    <Button title={text.recruit} onPress={recruit} />

                    <Button title={text.run} onPress={close} />

                </View>
            </View>
        </Modal>
    );
}