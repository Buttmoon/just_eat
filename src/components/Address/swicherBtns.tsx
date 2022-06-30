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
    _type?:boolean,
    setTab?:React.Dispatch<React.SetStateAction<0 | 1>>
}
const { width, height } = Dimensions.get("screen");
const SwicherBtns = ({_type, setTab, ...props}: Props) => {
    const progress = useSharedValue(0);
    const { usersStore,AddressStore ,ShopsStore} = useStores()
    const [type, setType] = useState<boolean>(_type || true)
    const position = useAnimatedStyle(()=>{
        let left = interpolate(progress.value, [0,1], [5,((width * .95) / 2)], Extrapolate.CLAMP)
        // let left = interpolate(progress.value, [0,1], [5,5], Extrapolate.CLAMP)
        return {
            left
        }
    })
    useEffect(()=>{
        setType( AddressStore.getActive() ? usersStore.delivery : false)
    },[])
    useEffect(()=>{
        
        progress.value = type ? withSpring(0, {
            stiffness:100
        }): withSpring(1, {
            stiffness:100
        }) 
        if(setTab){
            type ? setTab(0) : setTab(1)
            togglehaptic()
        }
    }, [type])
    

    return (
        <Animated.View style={styles.wrapper}>
            <Animated.View style={[styles.btn, position]}>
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
                onPress={()=>{setType(true)
                    usersStore.setDelivery(true)
                }}
                style={{
                    flexDirection:"row",
                    justifyContent:"center",
                    alignItems:"center",
                    width:(width * .9) / 2.1
                }}>
                    <Text allowFontScaling={false} style={[styles.btntext, {color:!type?"#98A0A9":Colors.darkBlue}]}>Доставка</Text>
                </TouchableOpacity> 
                    {/* <Infos style={{
                        marginHorizontal:2
                    }} fill={"#98A0A9"} />*/}
                <TouchableOpacity
                style={{
                    flexDirection:"row",
                    // flex:1,
                    width:(width * .9) / 2.1,
                    //width:(width * .9)*2,
                    // backgroundColor:"#ccc",
                    justifyContent:"center",
                    alignItems:"center"
                }}
                onPress={()=>{setType(false)
                    usersStore.setDelivery(false)
                }}>
                    <Text allowFontScaling={false} style={[styles.btntext, {color:type?"#98A0A9":Colors.darkBlue}]}>С собой</Text>
                </TouchableOpacity>
            </View>
        </Animated.View>
    )
}
const styles = StyleSheet.create({
    btntext:{
        fontFamily:Fonts.regular,
        fontWeight:"700",
        backgroundColor:Colors.transparent,
        fontSize:15,
        width:"100%",
        textAlign:"center",
        height:"100%"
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
    },
    btn: {
        position: "absolute",
        backgroundColor: "#FFF",
        height: 42,
        width: (width * .95) / 2.05,
        // width: (width * .95)-10,
        borderRadius: ((width * .95) / 2.3) / 2,
    }
})
export default SwicherBtns