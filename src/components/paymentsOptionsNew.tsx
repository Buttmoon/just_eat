import React, { useState, forwardRef, LegacyRef, Ref } from 'react'
import { View, Text, StyleSheet, TouchableOpacity, TouchableOpacityProps, Dimensions } from 'react-native'
import { clickhaptic, Colors, Fonts, Shadows } from '../tools'
import ApplePayIcon from './buttons/ApplePay'
import CardIcon from './buttons/CardIcon'
import CberbankIcon from './buttons/CberbankIcon'
import CheckIcon from './buttons/CheckIcon'
import NoneCheckIcon from './buttons/NoneCkeckIcon'

interface Props {
    Options:any,
    setOptions:any
}
interface OptionProps {
    active?: boolean,
    Icon: JSX.Element,
    children: any,
}
const Option = ({ active, Icon, children, ...props }: OptionProps & TouchableOpacityProps) => {
    return (
        <TouchableOpacity {...props}>
            <View style={{ ...styles.option, borderColor: active ? Colors.green : "#fff", }}>
                {Icon}
                <Text allowFontScaling={false} style={styles.textoption}>{children}</Text>
                {active ? <CheckIcon /> : <NoneCheckIcon />}
            </View>
        </TouchableOpacity>
    )
}

const PaymentsOptionsNew = ({setOptions, Options, ...props}:{
    setOptions:React.Dispatch<React.SetStateAction<boolean[]>>,
    Options:boolean[]
}) => {

    // React.useImperativeHandle(ref, () => ({
    //     setOptions,
    //     Options
    // })
    // )
    return (
        <View style={styles.options} >
            {/* <Option Icon={<ApplePayIcon />} active={Options[0]} onPress={() => setOptions((f:any)=>{
                clickhaptic()
                return [true, false]
            })} >
                Apple Pay
            </Option> */}
            {/* <Option Icon={<CberbankIcon />} active={Options[1]} onPress={() => setOptions([false, true, false])} >
                Sber Pay
            </Option> */}
            <Option Icon={<CardIcon />} active={Options[1]} onPress={() => setOptions((f:any)=>{
                clickhaptic()
                return [false, true]
            })} >
                Картой
            </Option>
        </View>
    )
}
const styles = StyleSheet.create({
    textoption: {
        marginHorizontal: 15,
        fontFamily: Fonts.bold,
        fontSize: 14,
        letterSpacing:-.3,
        flex: 1
        //   fontWeight:""
    },
    option: {
        // width: Dimensions.get("screen").width-10,
        // width: "100%",
        height: 50,
        borderRadius: 100,
        shadowOpacity:.06,
        shadowOffset:{
            width:0,
            height:0
        },
        shadowRadius:4,
        shadowColor:"#000",
        borderWidth: 2,
        paddingHorizontal: 20,
        flexDirection: "row",
        alignItems: "center",
        marginVertical: 5,
        backgroundColor:"#fff",
        // ...Shadows.regular
    },
    options: {
        // width: Dimensions.get("screen").width-10,
        width: "100%",
        paddingTop:16,
        alignSelf: "center",
        flexDirection: "column",
        justifyContent: "center"
    }
})
export default PaymentsOptionsNew
