// Example created during class to practice useReducer


import axios from 'axios';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState,useReducer } from 'react';
import { StyleSheet, Text, View, Button, TextInput, Image } from 'react-native';


export default function App() {
  /*const zdf = useRef(null);
  useEffect(()=>{
    setTimeout(()=>{
      zdt.current?.focus() 
    },100)
  },[])

  const res = useMemo(()=>{
    let nbr = 1
    for(let i = 1; i<100; i++)
      nbr*=i;
    return nbr;
  },[])
   console.log(res)*/


   const reducer = (currentNbr,action)=>{
    switch(action){
      case "+" : return currentNbr + 1
      case "-" : return currentNbr - 1
      case "RAZ" : return 0
    }
   }

  const [nbr,dispatchNbr] = useReducer(reducer,0)
  return (
    <View style={styles.container}>
      <View>
        <Button title="+" onPress={()=>dispatchNbr("+")} />
        <Button title="-" onPress={()=>dispatchNbr("-")} />
        <Button title="RAZ" onPress={()=>dispatchNbr("RAZ")} />
        <Text> {nbr} </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, 
    gap : 10,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

