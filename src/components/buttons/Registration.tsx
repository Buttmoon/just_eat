import React from 'react'
import { View, Text, StyleSheet, Dimensions } from 'react-native'
import { Colors } from "../../tools"
interface Props {
    
}
const {width, height} = Dimensions.get("screen");
const Registration = (props: Props) => {
    return (
        <View style={styles.btnWrapper}>
            <Text style={styles.btntext}>Зарегистрироваться</Text>
        </View>
    )
}
const styles = StyleSheet.create({
    btntext:{
        color:Colors.white,
        fontFamily:"Arial",
        fontSize:20,
        textAlignVertical:"center",
        textAlign:"center",
    },
    btnWrapper:{
    width: 311,
    height:60,
    marginVertical:20,
    justifyContent:"center",
    alignItems:"center",
    borderRadius:100,
    backgroundColor:Colors.blue
  }
})
export {Registration}
