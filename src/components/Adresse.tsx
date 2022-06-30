import React, { useState } from 'react'
import { View,TextInput, Text, StyleSheet, Button, TouchableOpacity, Dimensions } from 'react-native'
//import { Transition } from "react-native-reanimated"
//import { TextInput } from 'react-native'
import { Colors } from '../tools'

interface Props {
    
}

const Adresse = (props: Props) => {
       const [Addresse, setAddresse] = useState({
           comment:"",
           addresse:""
       });
    return (
        <View style={[styles.adresse]}>
            <Text allowFontScaling={false} style={styles.textADS}>Адрес</Text>
            <TextInput allowFontScaling={false}  placeholderTextColor={Colors.darkBlue} style={styles.input} onChange={(d)=>setAddresse({...Addresse, addresse:d.nativeEvent.text})} placeholder={"Малая Бронная ул., 15Б"} value={Addresse.addresse} />
            <Text allowFontScaling={false} style={styles.textADS}>Комментарий</Text>
            <TextInput allowFontScaling={false} placeholderTextColor={Colors.darkBlue} style={styles.input} onChange={(d)=>setAddresse({...Addresse, comment:d.nativeEvent.text})} placeholder={"Оставить у консьержа"} value={Addresse.comment} />
        </View>
    )
}
const styles = StyleSheet.create({
      btnText:{
        fontFamily:"SF Pro Display",
       fontSize:15,
       color:"#FFFFFF",
       // textAlign:"center",
       // textAlignVertical:"center",
       fontWeight:"700",
       // flex:1
      },
      adresse:{
         height:320,
         width: Dimensions.get("screen").width,
         borderRadius:24,
         backgroundColor:"#fff",
         position:"absolute",
         flexDirection:"column",
         justifyContent:"center",
         bottom:0
      },
      textADS:{
       fontFamily:"SF Pro Display",
       fontSize:15,
       fontWeight:"bold",
       color:"#13202F",
       marginVertical:5,
       alignSelf:"flex-start",
       marginLeft:"10%"
      },
      input:{
       width:311,
       height:50,
       borderRadius:100,
       backgroundColor:"#F1F6FA",
       borderColor:"#B3C6D6",
       color:Colors.darkBlue,
       paddingHorizontal:15,
       borderWidth:1,
       overflow:"hidden",
       marginVertical:5,
       alignSelf:"center"
      },
      btn:{
         backgroundColor:Colors.biskyBlue,
         width:311,
         height:50,
         borderRadius:100,
         overflow:"hidden",
         justifyContent:"center",
         alignItems:"center",
         marginVertical:5,
         alignSelf:"center"
      }
})
export default Adresse
