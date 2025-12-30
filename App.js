import { Alert, StyleSheet, Text, View } from 'react-native'
import React, { useEffect } from 'react'
import SplashScreen from 'react-native-splash-screen';
import { PermissionsAndroid } from 'react-native';
import messaging from '@react-native-firebase/messaging';

const App = () => {
  useEffect(() => {
    setTimeout(() => {
      SplashScreen.hide();
    }, 2000);
  }, []);

  const requestPermission = async () => {
    try {
     const result = await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS);
     console.log("Result", result);
     if(result === PermissionsAndroid.RESULTS.GRANTED){
      console.log("Permission Granted");
      requestToken();
     } else {
      console.log("Permission Denied");
      Alert.alert("Permission Denied", "You will not receive notifications");
     }

    } catch (err) {
      console.log(err);
    }
  }
  const requestIOSPermission = async()=>{
    const authStatus = await messaging().requestPermission();
    const enabled =
      authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
      authStatus === messaging.AuthorizationStatus.PROVISIONAL;

    if (enabled) {
      console.log('Authorization status:', authStatus);
      requestToken();
    }
  }       
const requestToken= async()=>{
  try {
   await messaging().registerDeviceForRemoteMessages();
    const token = await messaging().getToken();
    console.log("FCM Token:", token);
  } catch (error) {
    console.log( error);
  }
}


  useEffect(() => {
    if (Platform.OS === 'ios') {
      requestIOSPermission();
    } else {
      requestPermission();
    }

  }, []);
 useEffect(() => {
  const unsubscribe = messaging().onMessage(async remoteMessage => {
    const title =
      remoteMessage.data?.title ||
      remoteMessage.notification?.title ||
      'New Message';

    const body =
      remoteMessage.data?.body ||
      remoteMessage.notification?.body ||
      '';

    Alert.alert(title, body);
  });

  return unsubscribe;
}, []);


  return (
    <View>
      <Text>App</Text>
      <Text>App</Text>

    </View>
  )
}

export default App

const styles = StyleSheet.create({})