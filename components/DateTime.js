import { StyleSheet, Text, View,SafeAreaView } from "react-native";
import React,{useEffect,useState} from "react";
import moment from "moment-timezone";


const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];


const WeatherIcon = ({title,value,unit}) => {
    return (
  <View style={styles.weatherItem}>
    <Text style={styles.weatherItemTitle}>{title}</Text>
    <Text style={styles.weatherItemValue}>{value}{unit}</Text>
  </View>
    )
};

export default function DateTime({name,sys,main,coords}) {
  const [date,setDate]=useState('');
  const [time,setTime]=useState('');

  useEffect(()=>{
    setInterval(() => {
      const time = new Date();
      const month = time.getMonth();
      const date = time.getDate();
      const day = time.getDay();
      const hour = time.getHours();
      const hoursIn12HrFormat = hour >= 13 ? hour %12: hour
      const minutes = time.getMinutes();
      const ampm = hour >=12 ? ' pm' : ' am'
  
      setTime((hoursIn12HrFormat < 10? '0'+hoursIn12HrFormat : hoursIn12HrFormat) + ':' + (minutes < 10? '0'+minutes: minutes) +ampm) 
  
      setDate(days[day] + ', ' + date+ ' ' + months[month]) 
  
  }, 1000);
  },[])
  return (
    <SafeAreaView style={styles.container}>
      <View>
        <View>
          <Text style={styles.heading}>{time}</Text>
        </View>
        <View>
          <Text style={styles.subheading}>{date}</Text>
        </View>
        <View style={styles.weatherItemContainer}>
          <WeatherIcon title='Humidity' value={main? main.humidity : ""} unit='%' />
          <WeatherIcon title='Pressure' value={main? main.pressure : ""} unit='hpa' />
          <WeatherIcon title='Sunrise' value={sys? new Date(sys.sunrise*1000).toLocaleTimeString() : ''} />
          <WeatherIcon title='Sunset' value={sys? new Date(sys.sunset*1000).toLocaleTimeString() : ''}/>
        </View>
      </View>

      <View style={styles.rightAlign}>
        <Text style={styles.timezone}>{name? name : ''} {sys ?  sys.country : ""}</Text>
        <Text style={styles.timezone}>{main ? main.temp : ''}°c</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
    container:{
        flex:1.5,
        flexDirection:'row',
        justifyContent:'space-between',
        margin:10
    },
    heading:{
        fontSize:55,
        color:'white',
        fontWeight:'100'
    },
    subheading:{
        fontSize:25,
        color:'white',
        fontWeight:'300'
    },
    rightAlign:{
        textAlign:'right'
    },
    timezone:{
        fontSize:20,
        color:'white',
    },
    latlong:{
        fontSize:16,
        color:'white',
        fontWeight:700
    },
    weatherItemContainer:{
        backgroundColor:'#18181b99',
        borderRadius:10,
        padding:10,
        marginTop:30,
        borderWidth:2,
        borderColor:'white'
    },
    weatherItem:{
        flexDirection:'row',
        justifyContent:'space-between',
    },
    weatherItemTitle:{
        fontSize:14,
        color:'white',
        fontWeight:'100',
    },
    weatherItemValue:{
        fontSize:14,
        color:'white',
        fontWeight:'100'
    }
});
