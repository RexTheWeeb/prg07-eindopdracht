import { useEffect, useState, useRef, useContext } from "react";
import { View, Text, ActivityIndicator } from "react-native";
import MapView, { Marker } from "react-native-maps";
import * as Location from "expo-location";
import { useFocusEffect } from "@react-navigation/native";
import { useCallback } from "react";

import { getHotspots } from "../data/api.js";
import { monsters } from "../data/monsters.js";
import EncounterModal from "../components/EncounterModal";

import { GameContext } from "../context/GameContext.js";

import { LanguageContext } from "../context/LanguageContext";
import { translations } from "../data/translations";

function getDistance(lat1, lon1, lat2, lon2) {

    const R = 6371000; // straal aarde in meters

    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;

    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(lat1 * Math.PI / 180) *
        Math.cos(lat2 * Math.PI / 180) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    return R * c;
}

export default function MapScreen({ route }) {

    const mapRef = useRef(null);

    const [location, setLocation] = useState(null);
    const [hotspots, setHotspots] = useState([]);
    const [encounter, setEncounter] = useState(null);

    const { addMonster } = useContext(GameContext);
    const { language } = useContext(LanguageContext);

    const text = translations[language];

    async function init() {
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== "granted") return;

        const loc = await Location.getCurrentPositionAsync({});
        setLocation(loc.coords);

        const res = await getHotspots();
        setHotspots(res.data);
        console.log(res.data);
    }

    useEffect(() => {
        init();
    }, []);

    useFocusEffect(
        useCallback(() => {

            const hotspot = route?.params?.hotspot;

            if (!hotspot || !mapRef.current) return;

            const timeout = setTimeout(() => {
                mapRef.current.animateToRegion({
                    latitude: hotspot.latitude,
                    longitude: hotspot.longitude,
                    latitudeDelta: 0.01,
                    longitudeDelta: 0.01
                });
            }, 250);

            return () => clearTimeout(timeout);

        }, [route?.params?.hotspot])
    );

    if (!location) {
        return (
            <View>
                <ActivityIndicator />
                <Text>{text.loading}</Text>
            </View>
        );
    }

    return (
        <View style={{ flex: 1 }}>

            <MapView
                ref={mapRef}
                style={{ flex: 1 }}
                initialRegion={{
                    latitude: location.latitude,
                    longitude: location.longitude,
                    latitudeDelta: 0.01,
                    longitudeDelta: 0.01
                }}
            >

                <Marker coordinate={location} title="You" />

                {hotspots.map((spot) => (
                    <Marker
                        key={spot.id}
                        coordinate={{
                            latitude: spot.latitude,
                            longitude: spot.longitude
                        }}
                        onPress={() => {

                            const distance = getDistance(

                                location.latitude,

                                location.longitude,

                                spot.latitude,

                                spot.longitude

                            );

                            if (distance > 50) {

                                alert(

                                    `${text.tooFar}

${Math.round(distance)} ${text.meters}`

                                );

                                return;

                            }

                            const monster =
                                monsters.find(
                                    m => m.id === spot.monsterId
                                );

                            if (!monster) return;

                            setEncounter({

                                monster,

                                step: "encounter"

                            });

                        }}
                    />
                ))}

            </MapView>

            {encounter?.step === "encounter" && (
                <EncounterModal
                    visible={true}
                    monster={encounter.monster}
                    close={() => setEncounter(null)}
                    onRecruit={(monster) => {
                        if (monster) addMonster(monster);
                    }}
                />
            )}

        </View>
    );
}