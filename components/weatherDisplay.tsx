import React from 'react';
import { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, StyleSheet, TextInput, ActivityIndicator, Image} from "react-native";
import { ForecastParams, CurrentParams } from '../shared/interface';
import { fetchWeatherCurrent, fetchWeatherForecast } from '../utils/weatherAPI';

export default function WeatherDisplay({cityName}: {cityName: string}) {
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [temperature, setTemperature] = useState<number | null>(null);
    const [weatherImage, setWeatherImage] = useState<string>("../assets/images/CloudsSun.png");
    const [weatherQuality, setWeatherQuality] = useState<string>("Partly Cloudy");
    useEffect(() => {
        const getWeather = async () => {
            try {
                setLoading(true);
                setError(null);
                const params: ForecastParams = {cityName, days: 3};
                //const params: CurrentParams = {cityName};
                const data = await fetchWeatherForecast(params);
                if (data) {
                    setTemperature(data.current.temp_f);
                    setWeatherImage(data.current.condition.icon);
                    setWeatherQuality(data.current.condition.text);
                }
                else{
                    setError("Failed to fetch weather data");
                }
            }
            catch (err) {
                setError("An error occured while fetching data");
            }
            finally {
                setLoading(false);
            }
        };
        getWeather();
    }, [cityName]);

    return (
        <View style={styles.location}>
            {loading ? (
                <ActivityIndicator size="large" color="#0000ff" />
            ) : error ? (
                <Text style={styles.location_text}>{error}</Text>
            ) : cityName && temperature !== null ? (
                <View style={{alignItems: "center"}}>
                    <Image source={{ uri: `https:${weatherImage}` }} style =
                        {styles.image} />
                    <Text style={styles.location_text}>
                        {cityName}: {temperature}°
                    </Text>
                    <Text style = {styles.location_text}>
                        {weatherQuality}
                    </Text>
                </View>
            ) : (
                <Text style={styles.location_text}>No data available</Text>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        paddingTop: 70,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#ffffffff",
    },
    title: {
        fontSize: 24,
        fontWeight: "bold",
        justifyContent: "center",
    },
    text_entry: {
        fontSize: 16,
        color: "#db2727ff",
        alignContent: "center",
    },
    separator: {
        justifyContent: "center",
        alignItems: "center",
        marginVertical: 20,
        paddingTop: 80,
        fontSize: 80,
    },
    location: {
        justifyContent: "center",
        alignItems: "center",
        marginVertical: 20,
    },
    location_text: {
    color: "white",
    fontSize: 20,
    fontWeight: "bold",
    alignContent: "center",
    },
    image: {
        width: 200,
        height: 200,
    },
});
