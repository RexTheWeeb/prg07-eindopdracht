import AsyncStorage from "@react-native-async-storage/async-storage";


export async function saveData(key, value) {

    try {

        await AsyncStorage.setItem(
            key,
            JSON.stringify(value)
        );

    }

    catch (error) {

        console.log(error);

    }

}



export async function getData(key) {

    try {

        const data =
            await AsyncStorage.getItem(key);


        return data
            ? JSON.parse(data)
            : null;


    }

    catch (error) {

        console.log(error);

        return null;

    }

}