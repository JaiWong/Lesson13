//home.js
import React, {useState, useEffect} from 'react';
import {StatusBar, Button, SectionList, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import { datasource } from './Data.js';
import AsyncStorage from '@react-native-async-storage/async-storage';

const styles = StyleSheet.create({
    textStyle: {
        fontSize: 15,
        margin: 10,
        textAlign: 'left',
    },
    opacityStyle: {
        borderWidth: 1,
        marginHorizontal: 10,
        marginVertical: 4,
    },
    headerText: {
        fontSize: 20,
        margin: 10,
        textAlign: 'center',
        fontWeight:'bold',
        fontFamily:'impact'
    },
});

const Home = ({navigation}) => {

    const [myData, setMyData] = useState([]);

    const getMyData = async () => {
        try {
            let datastr = await AsyncStorage.getItem('alphadata');
            if (datastr != null) {
                setMyData(JSON.parse(datastr));
            }
            else {
                setMyData(datasource); // fallback
            }
        } catch (error) {
            console.log(error);
            setMyData(datasource);
        }
    };

    useEffect(() => {
        const unsubscribe = navigation.addListener('focus', () => {
            getMyData();
        });
        return unsubscribe;
    }, [navigation]);

    const renderItem = ({item, index, section}) => (
        <TouchableOpacity
            style={styles.opacityStyle}
            onPress={() => navigation.navigate("Edit", {
                index: index,
                type: section.title,
                key: item.key
            })}
        >
            <Text style={styles.textStyle}>{item.key}</Text>
        </TouchableOpacity>
    );

    return (
        <View>
            <StatusBar/>
            <Button title='Add Letter'
                onPress={() => {
                    let datastr = JSON.stringify(myData);
                    navigation.navigate("Add", { datastring: datastr });
                }}
            />

            <SectionList
                sections={myData}
                renderItem={renderItem}
                keyExtractor={(item, index) => item.key + index}
                renderSectionHeader={({section:{title, bgcolor}})=>(
                    <Text style={[styles.headerText, {backgroundColor: bgcolor}]}>
                        {title}
                    </Text>
                )}
            />
        </View>
    );
};

export default Home;
