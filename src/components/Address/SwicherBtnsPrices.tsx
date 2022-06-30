import React, { useEffect, useState } from 'react'
import Animated, { Extrapolate, interpolate, useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated'
import FastDeliveryIcon from '../buttons/DeliveryIcon';
import { View, StyleSheet, Dimensions, Text } from 'react-native'
import DeliveryServices from '../DeliveryServices';
import Infos from '../Infos';
import { Colors, Fonts, togglehaptic } from '../../tools';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { useStores } from '../../models/rootStore';

type Props = {
    ActivePrice?:{
        price:string,
        size:string
    },
    setActivePrice?:React.Dispatch<React.SetStateAction<{
        price:string,
        size:string
    }>>,
    prices?: Array<{
        price:string,
        size:string
    }>
}
const { width, height } = Dimensions.get("screen");
const SwicherBtnsPrices = ({prices, ActivePrice, setActivePrice, ...props}: Props) => {
    const progress = useSharedValue(0);
    // const { usersStore } = useStores()
    // console.log(prices);
    const position = useAnimatedStyle(()=>{
        let left = interpolate(progress.value, [0,1], [5,((width * .95) / 2)], Extrapolate.CLAMP)
        return {
            left
        }
    })
    useEffect(()=>{
        if(prices){
            progress.value = ActivePrice?.size == prices[0].size ? withSpring(0, {
                stiffness:100
            }): withSpring(1, {
                stiffness:100
            }) 
            togglehaptic()
        }
    }, [ActivePrice])
    return (
        <Animated.View style={styles.wrapper}>
            <Animated.View style={[ prices?.length > 1 ? styles.btn : styles.btn_none, position]}>
            </Animated.View>
            <View style={{
                width:"100%",
                height:"100%",
                flexDirection:"row",
                justifyContent:"space-around",
                alignSelf:"center",
                alignItems:"center",
                position:"relative"
            }}>
                <TouchableOpacity
                
                importantForAccessibility="yes"
                onPress={()=>{
                    if(prices && setActivePrice) {
                       if(prices[0]) setActivePrice(prices[0])
                    }
                }}
                style={{
                    flex:1,
                    // flexDirection:"row",
                    justifyContent:"center",
                    alignItems:"center",
                    position:"relative",
                    width:(width * .9) / 2.1,
                    backgroundColor:Colors.transparent
                }}>
                    <Text allowFontScaling={false} style={[styles.btntext, {color:prices && ActivePrice?.size == prices[0].size ?Colors.darkBlue:"#98A0A9"}]}>{prices ? `${prices[0].size.replace(/[^0-9]/g, "")} ${prices[0].size.replace(/[^a-zA-Z]/g, "")}`: "0,00 ml"}</Text>
                    {/* <Infos style={{
                        marginHorizontal:2
                    }} fill={"#98A0A9"} /> */}
                </TouchableOpacity>
                {
                    prices?.length > 1 ?  <TouchableOpacity
                    style={{
                        flexDirection:"row",
                        width:(width * .9) / 2.1,
                        justifyContent:"center",
                        alignItems:"center"
                    }}
                    onPress={()=>{
                        if(prices && setActivePrice){
                            if(prices.length > 1) setActivePrice(prices[1])
                        }
                    }}>
                        <Text allowFontScaling={false} style={[styles.btntext, {color: prices ?  prices.length > 1 ? ActivePrice?.size == prices[1].size ? Colors.darkBlue:"#98A0A9" : "#98A0A9" : "#98A0A9"}]}>{prices ? prices.length > 1 ?  `${prices[1].size.replace(/[^0-9]/g, "")} ${prices[1].size.replace(/[^a-zA-Z]/g, "")}` : "--- ml" : "0,00 ml"}</Text>
                    </TouchableOpacity> : <></>
                }
            </View>
        </Animated.View>
    )
}
const styles = StyleSheet.create({
    btntext:{
        fontFamily:Fonts.regular,
        fontWeight:"700",
        fontSize:15,
    },
    wrapper: {
        flexDirection:"row",
        backgroundColor: "#F1F6FA",
        width: (width * .95),
        justifyContent: "center",
        alignSelf:"center",
        height: 50,
        alignItems: "center",
        borderRadius: 100,
        overflow: "hidden",
        marginVertical:16
    },
    btn: {
        position: "absolute",
        backgroundColor: "#FFF",
        height: 42,
        width: (width * .95) / 2.05,
        //width: (width * .95) / 1.025,
        borderRadius: ((width * .95) / 2.3) / 2,
    },
    btn_none:{
        position: "absolute",
        backgroundColor: "#FFF",
        height: 42,
        // width: (width * .95) / 2.05,
        width: (width * .95) / 1.025,
        borderRadius: ((width * .95) / 2.3) / 2,
    }
})
export default SwicherBtnsPrices