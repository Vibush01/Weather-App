import { StyleSheet, Text, View, Image } from "react-native";
import React from "react";
import moment from "moment-timezone";
export default function FutureForecast({ data }) {
  {
  }
  return (
    <View style={{ flexDirection: "row" }}>
      {data && data.list.length > 0 && (
        data.list
          .slice(0, 5)
          .map((item, index) => {
            console.log(item.dt, "this is item");
            return(
            <FutureForecastItem key={index} dt={item.dt} tempMin={item.main.temp_min} tempMax={item.main.temp_max} icon={item.weather[0].icon} />
            )
})
      )}
    </View>
  );
}

const FutureForecastItem = ({ tempMax, tempMin,icon ,dt}) => {
  const img = { uri: `https://openweathermap.org/img/wn/${icon}@2x.png` };
  return (
    <View style={styles.futureForecastItemContainer}>
      <Text style={styles.day}>{moment.unix(dt).utcOffset("+05:30").format("h:mm A")}</Text>
      <Image source={img} style={styles.Image} />
      <Text style={styles.temp}>Max {tempMax}&#176;C</Text>
      <Text style={styles.temp}>Min {tempMin}&#176;C</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  Image: {
    height: 100,
    width: 100,
  },
  futureForecastItemContainer: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: "#00000033",
    borderRadius: 10,
    borderColor: "white",
    borderWidth: 1,
    padding: 20,
    marginLeft: 9,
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
});
