import React from "react";
import { useState, useEffect } from "react";
import { View, Text, StyleSheet } from "react-native";
import WeatherDisplay from "../components/weatherDisplay";
import SearchBar from "../components/searchBar";

export default function FrontScreen() {
    const [cityName, setCityName] = useState<string>("San Diego");

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Weather</Text>
            <View style={styles.search_bar} >
                <SearchBar onSearch={setCityName} />
            </View>
            <WeatherDisplay cityName={cityName}/>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingTop: 70,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#42dbd6ff",
    },
    title: {
        fontSize: 24,
        fontWeight: "bold",
        justifyContent: "center",
    },
    search_bar: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "gray",
        width: "90%",
        marginVertical: 10,
        alignSelf: "center",
        borderRadius: 5,
        height: 50,
    },
});