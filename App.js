import { StatusBar } from "expo-status-bar";
import {
  StyleSheet,
  Text,
  View,
  ImageBackground,
  SafeAreaView,
} from "react-native";
import DateTime from "./components/DateTime";
import WeatherScroll from "./components/WeatherScroll";
import React, { useEffect, useState } from "react";
import * as Location from "expo-location";

const img = require("./assets/image.png");
export default function App() {
  const [data, setData] = useState({});
  const [fiveDayForecast, setFiveDayForecast] = useState(null);

  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        fetchDataFromApi("40.7128", "-74.0060");
        fetchFiveDays("40.7128", "-74.0060");
        return;
      }

      let location = await Location.getCurrentPositionAsync({});
      // console.log(location, "this is location");
      fetchDataFromApi(location.coords.latitude, location.coords.longitude);
      fetchFiveDays(location.coords.latitude, location.coords.longitude);
    })();
  }, []);

  const fetchDataFromApi = async (latitude, longitude) => {
    const API_KEY = "90c9fec53d2eb7de564603354b5c28b0";
    if (latitude && longitude) {
      fetch(
        `https://api.openweathermap.org/data/2.5/weather?exclude=hourly,minutely&units=metric&appid=${API_KEY}&lat=${latitude}&lon=${longitude}`
      )
        .then((res) => res.json())
        .then((data) =>{
          // console.log(data, "this is data");
          setData(data);
        });
    }
  };
  const fetchFiveDays = async(latitude, longitude)=>{
    const API_KEY = "90c9fec53d2eb7de564603354b5c28b0";
    if (latitude && longitude) {
      fetch(
        `https://api.openweathermap.org/data/2.5/forecast?lat=${latitude}&lon=${longitude}&units=metric&appid=${API_KEY}`
      )
        .then((res) => res.json())
        .then((fivedays) =>{
          // console.log(fivedays.list[0], "this is fivedays");
          setFiveDayForecast(fivedays);
        });
    }


  }
  return (
    <View style={styles.container}>
      <ImageBackground source={img} style={styles.image}>
        <DateTime  name={data.name} sys={data.sys} main={data.main}  />
        {
          fiveDayForecast && <WeatherScroll fiveDayForecast={fiveDayForecast} />
        }
        <StatusBar style="auto" />
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  image: {
    flex: 1,
    resizeMode: "cover",
    justifyContent: "center",
  },
});
