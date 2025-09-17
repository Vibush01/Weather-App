import { StyleSheet, Text, View, ScrollView, Image } from "react-native";
import React from "react";
import FutureForecast from "./FutureForecast";
import moment from "moment-timezone";

export default function WeatherScroll({ fiveDayForecast }) {
  // {console.log(fiveDayForecast.list)}
  return (
    <ScrollView horizontal={true} style={styles.scrollview}>
      <CurrentTempEl data={fiveDayForecast ? fiveDayForecast.list[0] : ""} />
      <FutureForecast data={fiveDayForecast} />
    </ScrollView>
  );
}
const CurrentTempEl = ({ data }) => {
    // {console.log(data,'this is data')}
  const img = { uri: `https://openweathermap.org/img/wn/${data ? data.weather[0].icon : '01d'}@4x.png` };
  return (
    <View style={styles.currentTempContainer}>
      <Image source={img} style={styles.image} />
      <View style={styles.otherContainer}>
      <Text style={styles.day}>{data ? moment.unix(data.dt).format('dddd')  : ''}</Text>
          <Text style={styles.temp}>Max. Temp :{data ? data.main.temp_max : ''}</Text>
          <Text style={styles.temp}>Min. Temp :{data ? data.main.temp_min : ''}</Text>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  image: {
    width: 150,
    height: 150,
  },
  scrollview: {
    flex: 0.3,
    backgroundColor: "#18181bcc",
    padding: 30,
  },
  currentTempContainer: {
    flexDirection: "row",
    backgroundColor: "#00000033",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 10,
    borderColor: "white",
    borderWidth: 1,
    padding: 10,
  },
  day: {
    fontSize: 20,
    color: "white",
    backgroundColor: "#3c3c44",
    padding: 10,
    textAlign: "center",
    borderRadius: 50,
    fontWeight: 200,
    marginBottom: 15,
  },
  temp: {
    color: "white",
    textAlign: "center",
    fontWeight: "100",
    fontSize: 16,
  },
  otherContainer: {
    paddingRight: 60,
  },
});
