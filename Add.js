//add.js
import React, { useState } from 'react';
import { StatusBar, View, Button, Text, TextInput } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Add = ({ navigation, route }) => {
    const [letter, setLetter] = useState("");
    const [type, setType] = useState("Vowels");

    const setData = async (value) => {
        await AsyncStorage.setItem("alphadata", value);
        navigation.navigate("Home");
    };

    let mydata = [];
    if (route?.params?.datastring) {
        mydata = JSON.parse(route.params.datastring);
    } else {
        // fallback if opened incorrectly
        mydata = [
            { title: "Vowels", bgcolor: "lightblue", data: [] },
            { title: "Consonants", bgcolor: "lightgreen", data: [] }
        ];
    }

    return (
        <View>
            <StatusBar/>
            <Text>Letter:</Text>

            <TextInput
                maxLength={1}
                style={{borderWidth:1, marginBottom:10}}
                value={letter}
                onChangeText={setLetter}
            />

            <Picker
                selectedValue={type}
                onValueChange={setType}
            >
                <Picker.Item label='Vowels' value='Vowels'/>
                <Picker.Item label='Consonants' value='Consonants'/>
            </Picker>

            <Button 
                title='Submit'
                onPress={() => {
                    if (letter.trim() === "") return;

                    const item = { key: letter };
                    const indexnum = (type === "Vowels") ? 0 : 1;

                    mydata[indexnum].data.push(item);

                    setData(JSON.stringify(mydata));
                }}
            />
        </View>
    );
};

export default Add;
