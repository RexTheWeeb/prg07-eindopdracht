import {
    View,
    Text,
    FlatList,
    TouchableOpacity,
    StyleSheet
} from "react-native";

import { useEffect, useState } from "react";

import { getHotspots } from "../data/api.js";

import {
    useContext
} from "react"

import {
    ThemeContext
} from "../context/ThemeContext.js";

import {
    themes
} from "../data/theme.js";

import {
    LanguageContext
}
    from "../context/LanguageContext.js";

import {
    translations
} from "../data/translations.js";

import * as Location from "expo-location";


export default function HotspotsScreen({ navigation }) {

    const { theme } = useContext(ThemeContext);

    const colors = themes[theme];


    const [hotspots, setHotspots] = useState([]);

    const [offline, setOffline] = useState(false);

    const [location, setLocation] = useState(null);

    const {
        language
    }
        =
        useContext(LanguageContext);


    const text =
        translations[language];



    useEffect(() => {

        loadHotspots();

        loadLocation();

    }, []);



    async function loadHotspots() {

        const result =
            await getHotspots();


        setHotspots(
            result.data
        );


        setOffline(
            result.offline
        );

    }

    async function loadLocation() {

        const { status } =
            await Location.requestForegroundPermissionsAsync();

        if (status !== "granted") return;

        const current =
            await Location.getCurrentPositionAsync({});

        setLocation(current.coords);

    }

    function getDistance(lat1, lon1, lat2, lon2) {

        const R = 6371000;

        const dLat = (lat2 - lat1) * Math.PI / 180;

        const dLon = (lon2 - lon1) * Math.PI / 180;

        const a =
            Math.sin(dLat / 2) ** 2 +
            Math.cos(lat1 * Math.PI / 180) *
            Math.cos(lat2 * Math.PI / 180) *
            Math.sin(dLon / 2) ** 2;

        return R * 2 *
            Math.atan2(
                Math.sqrt(a),
                Math.sqrt(1 - a)
            );

    }



    return (


        <View
            style={{
                flex: 1,
                backgroundColor: colors.background
            }}>


            {
                offline &&
                <Text style={{
                    color: colors.text,
                    textAlign: "center",
                    padding: 10
                }}>
                    📡 {text.offline}
                </Text>
            }


            <FlatList

                data={hotspots}

                keyExtractor={(item) => item.id.toString()}


                renderItem={({ item }) => (


                    <TouchableOpacity
                        style={[styles.card, { backgroundColor: colors.card }]}
                        onPress={() => navigation.navigate("HotspotDetail", { hotspot: item })}
                    >

                        <Text style={{ color: colors.text }}>
                            {item.name}
                        </Text>

                        <Text style={{ color: colors.text }}>

                            {text.monsterLocation}

                        </Text>

                        {
                            location &&

                            <Text style={{ color: colors.text }}>

                                {text.distance}: {

                                    Math.round(

                                        getDistance(

                                            location.latitude,

                                            location.longitude,

                                            item.latitude,

                                            item.longitude

                                        )

                                    )

                                } {text.meters}

                            </Text>

                        }

                        <TouchableOpacity
                            onPress={() => navigation.navigate("Map", { hotspot: item })}
                        >
                            <Text style={{ color: colors.text }}>
                                📍 {text.showOnMap}
                            </Text>
                        </TouchableOpacity>

                    </TouchableOpacity>



                )}


            />


        </View>

    );

}



const styles = StyleSheet.create({

    container: {
        flex: 1,
        padding: 20
    },


    card: {

        padding: 20,

        marginBottom: 15,

        borderRadius: 10,

    },


    name: {

        fontSize: 18,

        fontWeight: "bold"

    }

});