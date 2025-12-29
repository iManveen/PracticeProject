import { StyleSheet, Text, View } from 'react-native'
import React, { useEffect } from 'react'
import SplashScreen from 'react-native-splash-screen';

const App = () => {
    useEffect(() => {
    setTimeout(() => {
      SplashScreen.hide();
    }, 2000);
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