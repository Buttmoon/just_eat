import React, { useEffect, useState } from 'react'
import { View, Text, StyleSheet, Dimensions, Alert } from 'react-native'
import { TouchableOpacity } from 'react-native'
import Svg, { Path } from 'react-native-svg'
import { useStores } from '../models/rootStore'
import { Colors } from '../tools'
import FastDeliveryIcon from './buttons/DeliveryIcon'

interface Props {
    listDelivery:any[],
    isdeliveryOne:boolean,
    setIsdeliveryOne:any
}

const DeliveryType = ({setIsdeliveryOne,isdeliveryOne,listDelivery}: Props) => {
    // const [isdeliveryOne, setIsdeliveryOne] = useState(true);

    return (
        <View style={styles.btnsSWITCHERS}>
            <View style={styles.btns}>
                <TouchableOpacity onPress={() => setIsdeliveryOne(false)} style={isdeliveryOne ? styles.btnwrapperon : styles.btnwrapperoff}>
                    <FastDeliveryIcon style={{
                        marginHorizontal: 10
                    }} />
                    <Text allowFontScaling={false} style={styles.ytext}>Доставка курьером / {listDelivery ? listDelivery[0]?.duration :'null0 мин'}</Text>
                    <Text allowFontScaling={false} style={styles.price}>
                        {listDelivery ? listDelivery[0]?.price :'null0₽'}
                    </Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => setIsdeliveryOne(true)} style={isdeliveryOne ? styles.btnwrapperoff : styles.btnwrapperon}>
                    <FastDeliveryIcon style={{
                        marginHorizontal: 10
                    }} />
                    <Text allowFontScaling={false} style={styles.ytext}>Доставка курьером / {listDelivery ? listDelivery[1]?.duration :'null1 мин'}</Text>
                    <Text allowFontScaling={false} style={styles.price}>
                    {listDelivery ? listDelivery[1]?.price :'null1₽'}
                    </Text>
                </TouchableOpacity>
            </View>
        </View>
    )
}
const styles = StyleSheet.create({
    btnwrapperon: {
        height: 50,
        width: Dimensions.get("screen").width - 10,
        marginVertical: 5,
        borderRadius: 100,
        // justifyContent:"space-evenly",
        alignSelf: "center",
        alignItems: "center",
        shadowColor: "#00000028",
        shadowOpacity: .2,
        shadowOffset: {
            width: 0,
            height: 3
        },
        backgroundColor: "#FFFFFF",
        flexDirection: "row",
        marginHorizontal: 2,
    },
    btnwrapperoff: {
        height: 50,
        borderWidth: 2,
        marginVertical: 5,
        borderColor: Colors.green,
        width: Dimensions.get("screen").width - 10,
        borderRadius: 100,
        alignSelf: "center",
        shadowColor: "#00000028",
        shadowOpacity: .2,
        shadowOffset: {
            width: 0,
            height: 3
        },
        flexDirection: "row",
        // justifyContent: "center",
        alignItems: "center",
        marginHorizontal: 2,
        backgroundColor: "#FFFFFF"
    },
    btnsSWITCHERS: {
        height: 132,
        width: Dimensions.get("screen").width - 10,
        flexDirection: "column",
        justifyContent: "center",
        // alignItems:"center"
        borderColor: "#F1F6FA",
        borderTopWidth: 2
    },
    ytext: {
        fontFamily: "SF Pro Text",
        fontSize: 13,
        fontWeight: "300",
        color: Colors.darkBlue,
        flex: .95
    },
    price: {
        fontFamily: "SF Pro Text",
        fontSize: 15,
        fontWeight: "bold",
        color: Colors.darkBlue,
        // alignSelf:"center"
    },
    title: {
        fontFamily: "SF Pro Display",
        fontSize: 15,
        fontWeight: "bold",
        color: "#000000",
        marginVertical: 15,
        marginLeft: 25
    },
    btns: {
        height: 108,
        width: Dimensions.get("screen").width - 10,
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "space-evenly",
        alignSelf: "center"
    }
})
export default DeliveryType
