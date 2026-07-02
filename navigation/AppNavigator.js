import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import HomeScreen from "../screens/HomeScreen.js";
import MapScreen from "../screens/MapScreen.js";
import TeamScreen from "../screens/TeamScreen.js";
import SettingsScreen from "../screens/SettingScreen.js";
import HotspotsScreen from "../screens/HotspotScreen.js";
import HotspotDetailScreen from "../screens/HotspotDetailsScreen.js";

import {
    useContext
}
    from "react";


import {
    LanguageContext
}
    from "../context/LanguageContext";


import {
    translations
}
    from "../data/translations";

const Tab = createBottomTabNavigator();

export default function AppNavigator() {

    const {
        language
    }
        =
        useContext(LanguageContext);


    const text =
        translations[language];

    return (
        <NavigationContainer>
            <Tab.Navigator>
                <Tab.Screen
                    name="Home"
                    component={HomeScreen}
                />

                <Tab.Screen
                    name="Map"
                    component={MapScreen}
                />

                <Tab.Screen
                    name="Team"
                    component={TeamScreen}
                />

                <Tab.Screen

                    name="Hotspots"

                    component={HotspotsScreen}

                    options={{
                        title: text.hotspots
                    }}

                />

                <Tab.Screen

                    name="HotspotDetail"
                    component={HotspotDetailScreen}

                />

                <Tab.Screen
                    name="Settings"
                    component={SettingsScreen}
                />
            </Tab.Navigator>
        </NavigationContainer>
    );
}