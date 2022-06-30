import React, { useState } from 'react'
import { View,TextInput, Text, Image, StyleSheet, Button, TouchableOpacity, Dimensions } from 'react-native'
import { Transition } from "react-native-reanimated"
//import { TextInput } from 'react-native-gesture-handler'
import { Colors } from '../tools'
import Svg, { Path } from 'react-native-svg'
import { useStores } from '../models/rootStore'

interface Props {
    Addresse:any, 
    setAddresse:any
}

const Adresse2 = ({Addresse, setAddresse}: Props) => {
    const { ConfigsStore, usersStore } = useStores()
    
    return (
        <View style={[styles.adresse]}>
            <Text allowFontScaling={false} style={styles.textADS}>Адрес доставки</Text>
            <View style={styles.input2Wrapper}>
                <TextInput allowFontScaling={false} allowFontScaling={false} placeholderTextColor={Colors.darkBlue} style={styles.input2}
                 onChange={(d) =>ConfigsStore.setAddress(d.nativeEvent.text)} 
                 placeholder={"Малая Бронная ул., 15Б"} 
                 value={usersStore.address as any} />
                <Svg style={{
                    position: "absolute",
                    left: 12,
                    marginVertical: 18
                }} width="25" height="25" viewBox="0 0 18 18" fill="none">
                    <Path fill-rule="evenodd" clip-rule="evenodd" d="M5.43752 7.5C5.43752 5.53249 7.0325 3.9375 9.00002 3.9375C10.9675 3.9375 12.5625 5.53249 12.5625 7.5C12.5625 9.46751 10.9675 11.0625 9.00002 11.0625C7.0325 11.0625 5.43752 9.46751 5.43752 7.5ZM9.00002 5.0625C7.65382 5.0625 6.56252 6.15381 6.56252 7.5C6.56252 8.84619 7.65382 9.9375 9.00002 9.9375C10.3462 9.9375 11.4375 8.84619 11.4375 7.5C11.4375 6.15381 10.3462 5.0625 9.00002 5.0625Z" fill="#13202F" />
                    <Path fill-rule="evenodd" clip-rule="evenodd" d="M2.64329 6.64264C2.90904 3.41868 5.60315 0.9375 8.83804 0.9375H9.162C12.3969 0.9375 15.091 3.41868 15.3567 6.64264C15.4995 8.3745 14.9645 10.0942 13.8645 11.4394L10.2698 15.8358C9.6135 16.6383 8.38654 16.6384 7.73029 15.8358L4.13549 11.4394C3.0355 10.0942 2.50054 8.3745 2.64329 6.64264ZM8.83804 2.0625C6.18864 2.0625 3.98214 4.09461 3.76449 6.73506C3.64568 8.17644 4.09091 9.60768 5.00641 10.7273L8.6012 15.1236C8.80733 15.3757 9.19271 15.3757 9.39884 15.1236L12.9936 10.7273C13.9091 9.60767 14.3544 8.17644 14.2356 6.73506C14.0179 4.09461 11.8114 2.0625 9.162 2.0625H8.83804Z" fill="#13202F" />
                </Svg>
            </View>
            <Text  allowFontScaling={false} style={styles.textADS}>Комментарий</Text>
            <View style={styles.input2Wrapper}>
                <TextInput allowFontScaling={false} allowFontScaling={false} placeholderTextColor={Colors.gray} style={styles.input} 
                onChange={(d) => setAddresse({ ...Addresse, comment: d.nativeEvent.text })}
                 placeholder={"Оставить у консьержа"} value={Addresse.comment} />
                <Svg style={{
                    position: "absolute",
                    left: 12,
                    marginVertical: 18
                }} width="25" height="25" viewBox="0 0 18 18" fill="none">
                    <Path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M3.444 10.916C1.758 6.778 4.802 2.25 9.27 2.25h.24a6.05 6.05 0 016.052 6.05 6.737 6.737 0 01-6.737 6.737H2.96a.562.562 0 01-.352-1l1.479-1.188a.188.188 0 00.056-.217l-.7-1.716zM9.27 3.375c-3.67 0-6.17 3.718-4.785 7.116l.699 1.717a1.312 1.312 0 01-.394 1.518l-.232.186h4.267c3.099 0 5.611-2.512 5.611-5.611a4.926 4.926 0 00-4.925-4.926H9.27z"
                        fill="#13202F"
                    />
                </Svg>
            </View>
          
            {/* <TouchableOpacity onPress={() => null}>
                <View style={styles.btn}>
                    <Text style={styles.btnText}>
                        Везите сюда!
                    </Text>
                </View>
            </TouchableOpacity> */}
        </View>
    )
}
const styles = StyleSheet.create({
 
    btnText: {
        fontFamily: "SF Pro Display",
        fontSize: 15,
        color: "#FFFFFF",
        //    textAlign:"center",
        //    textAlignVertical:"center",
        fontWeight: "700",
        //    flex:1
    },
    adresse: {
        height: 246,
        width: Dimensions.get("screen").width,
        borderRadius: 24,
        backgroundColor: "#fff",
        //  position:"absolute",
        flexDirection: "column",
        justifyContent: "center",
        //  bottom:0
    },
    textADS: {
        fontFamily: "SF Pro Display",
        fontSize: 15,
        fontWeight: "bold",
        color: "#13202F",
        marginVertical: 5,
        alignSelf: "flex-start",
        marginLeft: "10%"
    },
    input: {
        width: 312,
        height: 52,
        borderRadius: 100,
        backgroundColor: "#F1F6FA",
        // borderColor: "#B3C6D6",
        color: Colors.darkBlue,
        paddingRight: 15,
        paddingLeft: 40,
        // borderWidth: 1,
        overflow: "hidden",
        marginVertical: 5,
        alignSelf: "center"
    },
    input2: {
        width: 311,
        height: 50,
        borderRadius: 100,
        backgroundColor: "#ffffff",
        borderColor: "#B3C6D6",
        color: Colors.darkBlue,
        paddingRight: 15,
        paddingLeft: 40,
        borderWidth: 1,
        overflow: "hidden",
        marginVertical: 5,
        alignSelf: "center"
    },
    input2Wrapper: {
        width: 312,
        height: 52,
        borderRadius: 100,
        marginVertical: 7,
        alignSelf: "center"
    },
    btn: {
        backgroundColor: Colors.biskyBlue,
        width: 311,
        height: 50,
        borderRadius: 100,
        overflow: "hidden",
        justifyContent: "center",
        alignItems: "center",
        marginVertical: 5,
        alignSelf: "center"
    }
})
export default Adresse2
