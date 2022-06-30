import React, { useState } from 'react'
import { View, Text, StyleSheet, TouchableOpacity, TouchableOpacityProps, Dimensions } from 'react-native'
import { Colors } from '../tools'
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
const PaymentsOptions = ({setOptions, Options}: Props) => {
    
    return (
        <View style={styles.options}>
            {/* <Option Icon={<ApplePayIcon />} active={Options[0]} onPress={() => setOptions([true, false])} >
                Apple Pay
            </Option> */}
            {/* <Option Icon={<CberbankIcon />} active={Options[1]} onPress={() => setOptions([false, true, false])} >
                Sber Pay
            </Option> */}
            <Option Icon={<CardIcon />} active={Options[1]} onPress={() => setOptions([false, true])} >
                Новой картой
            </Option>
        </View>
    )
}
const styles = StyleSheet.create({
    textoption: {
        marginHorizontal: 15,
        fontFamily: "SF Pro Text",
        fontSize: 13,
        flex: 1
        //   fontWeight:""
    },
    option: {
        width: Dimensions.get("screen").width-10,
        height: 50,
        borderRadius: 100,
        shadowOpacity:.1,
        shadowOffset:{
            width:.1,
            height:.1
        },
        shadowRadius:100,
        shadowColor:"#1b1a1a79",
        borderWidth: 2,
        paddingHorizontal: 20,
        flexDirection: "row",
        alignItems: "center",
        marginVertical: 5,
        backgroundColor:"#fff"
    },
    options: {
        width: Dimensions.get("screen").width-10,
        height: 190,
        alignSelf: "center",
        flexDirection: "column",
        justifyContent: "center"
    }
})
export default PaymentsOptions
