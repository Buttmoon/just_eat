import React, { useState } from 'react'
import { View, Text, StyleSheet, Dimensions } from 'react-native'
import { TouchableOpacity } from 'react-native'
import Svg, { Path } from 'react-native-svg'

interface Props {
    setIsdelivery:any,
    isdelivery:boolean
}

const SwitcherBtns = ({setIsdelivery, isdelivery}: Props) => {
    return (
        <View style={styles.btnsSWITCHERS}>
            <Text allowFontScaling={false} style={styles.title}>Получение</Text>
            <View style={styles.btns}>
                <TouchableOpacity onPress={()=>setIsdelivery(true)} style={isdelivery ? styles.btnwrapperon : styles.btnwrapperoff}>
                    <Text allowFontScaling={false} style={isdelivery ? styles.ytext :styles.ytextoff}>Доставка</Text>
                    <Svg width="19" height="18" viewBox="0 0 19 18" fill="none" >
                        <Path d="M9.24982 8.06249C9.56048 8.06249 9.81232 8.31433 9.81232 8.62499V12.375C9.81232 12.6856 9.56048 12.9375 9.24982 12.9375C8.93916 12.9375 8.68732 12.6856 8.68732 12.375L8.68732 8.62499C8.68732 8.31433 8.93916 8.06249 9.24982 8.06249Z" fill="#98A0A9" />
                        <Path d="M9.24982 6.74999C9.66403 6.74999 9.99982 6.4142 9.99982 5.99999C9.99982 5.58578 9.66403 5.24999 9.24982 5.24999C8.8356 5.24999 8.49982 5.58578 8.49982 5.99999C8.49982 6.4142 8.8356 6.74999 9.24982 6.74999Z" fill="#98A0A9" />
                        <Path fill-rule="evenodd" clip-rule="evenodd" d="M5.73737 2.82655C8.05303 2.56774 10.4466 2.56774 12.7622 2.82655C14.132 2.97965 15.2382 4.05863 15.3993 5.43635C15.6763 7.80404 15.6763 10.1959 15.3993 12.5636C15.2382 13.9413 14.132 15.0203 12.7622 15.1734C10.4466 15.4322 8.05303 15.4322 5.73737 15.1734C4.36758 15.0203 3.26141 13.9413 3.10027 12.5636C2.82335 10.1959 2.82335 7.80404 3.10027 5.43635C3.26141 4.05863 4.36758 2.97965 5.73737 2.82655ZM12.6373 3.94459C10.4047 3.69506 8.09494 3.69506 5.86232 3.94459C5.004 4.04052 4.31696 4.71796 4.21765 5.56704C3.95089 7.8479 3.95089 10.1521 4.21765 12.4329C4.31696 13.282 5.004 13.9595 5.86232 14.0554C8.09494 14.3049 10.4047 14.3049 12.6373 14.0554C13.4956 13.9595 14.1826 13.282 14.282 12.4329C14.5487 10.1521 14.5487 7.8479 14.282 5.56704C14.1826 4.71796 13.4956 4.04052 12.6373 3.94459Z" fill="#98A0A9" />
                    </Svg>
                </TouchableOpacity>
                <TouchableOpacity onPress={()=>setIsdelivery(false)} style={isdelivery ? styles.btnwrapperoff : styles.btnwrapperon}>
                    <Text allowFontScaling={false} style={isdelivery ? styles.ytextoff : styles.ytext}>С собой</Text>
                </TouchableOpacity>
            </View>
        </View>
    )
}
const styles = StyleSheet.create({
    btnwrapperon:{
      height:42,
      width:(Dimensions.get("screen").width-10)/2.1,
      borderRadius:100,
      justifyContent:"center",
      alignItems:"center",
      backgroundColor:"#FFFFFF",
      flexDirection:"row",
      marginHorizontal:2
    },
    btnwrapperoff:{
        height:42,
        width:(Dimensions.get("screen").width-10)/2.1,
        borderRadius:100,
        flexDirection:"row",
        justifyContent:"center",
        alignItems:"center",
        marginHorizontal:2,
        backgroundColor:"#F1F6FA"
    },
    ytextoff:{
        fontFamily:"SF Pro Text",
        fontSize:13,
        fontWeight:"bold",
        color:"#98A0A9"
    },
    btnsSWITCHERS: {
        height: 132,
        width: Dimensions.get("screen").width-10,
        flexDirection: "column",
        justifyContent: "center",
        // alignItems:"center"
        borderColor:"#F1F6FA",
        borderTopWidth:2
    },
    ytext:{
      fontFamily:"SF Pro Text",
      fontSize:13,
      fontWeight:"bold",
      color:"#13202F"
    },
    title: {
        fontFamily: "SF Pro Display",
        fontSize: 15,
        fontWeight: "bold",
        color:"#000000",
        marginVertical:15,
        marginLeft:25
    },
    btns: {
        height: 50,
        width: Dimensions.get("screen").width-10,
        borderRadius: 100,
        backgroundColor: "#F1F6FA",
        flexDirection:"row",
        alignItems:"center",
        justifyContent:"space-evenly",
        alignSelf:"center"
    }
})
export default SwitcherBtns
