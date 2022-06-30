import React, { useEffect, useRef, useState } from 'react'
import { View, TouchableOpacity, Text, ScrollView, StyleSheet, Dimensions } from 'react-native'
import { TextInput } from 'react-native-gesture-handler';
//import { TouchableOpacity } from 'react-native-gesture-handler';
import MapView, { Marker, Region } from 'react-native-maps';
import PlaceShopIcon from '../components/Address/PlaceShopIcon';
import DeliveryServices from '../components/DeliveryServices';
import DeliveryServicesInPlace from '../components/DeliveryServicesInPlace';
import HeaderOrder from '../components/Header'
import HeaderOrderFollow from '../components/HeaderOrderFollow';
import MarkerIcon from '../components/maps/MarkerIcon';
import { useStores } from '../models/rootStore';
import { Colors } from '../tools';

interface Props {
    navigation: any
}

const OrderFollowAtPlace = ({ navigation }: Props) => {
    const scroller = useRef(null);
    const [order, setOrder] = useState({});
    const [status, setStatus] = useState(0)
    const [opendelete, setOpenDelete] = useState(false);
    const [title, setTitle] = useState("")
    const [subtitle, setsubTitle] = useState("")
    const [Position, setPosition] = useState({
        latitude: 55.7558,
        longitude: 37.9072,
        latitudeDelta: 0.3022,
        longitudeDelta: 0.3421,
    });

    useEffect(() => {
        const order = navigation?.state?.params || {};
        // console.log(order);
        setOrder(order);
        // switch (status) {
        //     case 0:
        //         setTitle("Заказ создан");
        //         setsubTitle("Скоро мы начнем его готовить");
        //     case 1:
        //         setTitle("Заказ на кухне");
        //         setsubTitle("Приготовим в ближайшее время");
        //     case 2:
        //         setTitle("Готов к выдаче");
        //         setsubTitle("Приятного чаепития!");
        //     default:
        //         setTitle("Заказ создан");
        //         setsubTitle("Скоро мы начнем его готовить");
        // }
        setTimeout(()=>{
            setStatus(0)
        }, 2200)
        setTimeout(()=>{
            setStatus(1)
        }, 2200*2)
        setTimeout(()=>{
            setStatus(2)
        }, 2200*3)
        return () => {
            setOrder({})
        }
        
       
    }, [])
    useEffect(()=>{
        setTitle(["Заказ создан", "Заказ на кухне", "Готов к выдаче"][status])
        setsubTitle(["Скоро мы начнем его готовить", "Приготовим в ближайшее время", "Приятного чаепития!"][status])
    }, [status])
    return (
        <View style={styles.Orders}>
            <MapView
                style={styles.map}
                initialRegion={Position}
                // pitchEnabled={false}
                // liteMode
                initialCamera={{
                    center: {
                        latitude: 55.7558,
                        longitude: 37.6172,
                    },
                    zoom: 10,
                    heading: 0,
                    pitch: 2,
                    altitude: 0
                }}
                scrollEnabled={false}
                zoomEnabled={false}
                // camera={{
                //     center: {
                //         latitude: 55.7558,
                //         longitude: 37.6172,
                //     },
                //     zoom: 100,
                //     heading: 0,
                //     pitch: 2,
                //     altitude: 0
                // }}
                region={{
                    latitude: 55.7558,
                    longitude: 37.6172,
                    latitudeDelta: 0.0922,
                    longitudeDelta: 0.0421,
                }}
                onRegionChange={(r: Region) => setPosition(r)}
            >
                <Marker coordinate={{
                    latitude: 55.7558,
                    longitude: 37.6172
                }}>
                    <PlaceShopIcon  />
                    </Marker>
            </MapView>
            <HeaderOrderFollow close={()=>{
                navigation.goBack()
                // if(navigation?.state?.params?.paymentPanel){
                //     navigation?.state?.params?.paymentPanel.current.show()
                // }
                }} setOpenDelete={setOpenDelete} nav={navigation} orderid={"302-02"} />
            <View style={styles.following}>
                <View style={styles.followingHeader}>
                    {/* <Text style={styles.title} accessibilityViewIsModal>
                        {title}
                    </Text> */}
                    <TextInput 
                    allowFontScaling={false}
                    editable={false}
                    style={styles.title} value={title} />
                    {/* <Text style={styles.subtitle} accessibilityViewIsModal>
                        {subtitle}
                    </Text> */}
                    <TextInput 
                    allowFontScaling={false}
                    editable={false}
                    style={styles.subtitle} value={subtitle} />
                </View>
                <View style={styles.followingTools}>
                    <DeliveryServicesInPlace step={status} />
                </View>
                {/* <TouchableOpacity style={styles.btnChat}>
                        <Text style={styles.btnChatTxt}>
                            Чат поддержки
                        </Text>
                    </TouchableOpacity> */}
            </View>
        </View>
    )
}
const styles = StyleSheet.create({
    title: {
        fontFamily: "SF Pro Display",
        fontSize: 15,
        fontWeight: "bold",
        color: "#000000",
        marginVertical: 7
    },
    subtitle: {
        fontFamily: "SF Pro Display",
        fontSize: 13,
        fontWeight: "500",
        color: Colors.gray
    },
    followingHeader: {
        alignSelf: "center",
        alignItems: "center",
        paddingVertical: 20,
        width: "85%",
        position: "absolute",
        top: 0,
        borderBottomColor: Colors.gray,
        // borderTopColor: Colors.gray,
        // borderTopWidth: .5,
        borderBottomWidth: .2
    },
    btnChatTxt: {
        fontFamily: "SF Pro Display",
        fontSize: 15,
        fontWeight: "bold",
        color: Colors.gray
    },
    btnChat: {
        height: 50,
        width: 311,
        borderRadius: 100,
        borderWidth: 2,
        borderColor: Colors.gray,
        justifyContent: "center",
        alignItems: "center",
        marginVertical: 20,
        alignSelf: "center"
    },
    following: {
        position: "absolute",
        bottom: 0,
        // zIndex:199,
        height: 282,
        width: Dimensions.get("screen").width,
        flexDirection: "column",
        justifyContent: "center",
        backgroundColor: Colors.white
    },
    followingTools: {
        width: "100%",
        alignItems: "center",
        paddingTop: 10
    },
    map: {
        // flex: 1,
        position: "absolute",
        top: 0,
        left: 0,
        width: Dimensions.get("window").width,
        height: Dimensions.get("window").height
    },
    Orders: {
        flex: 1,
        alignItems: "center",
        backgroundColor: "#fff"
    },
    scroll: {
        height: Dimensions.get("screen").height
    },
    contentContainerStyle: {
        //flex: 1,
        alignItems: "center",
        backgroundColor: "#fff",
        //justifyContent:"center"
    },
    scrollcontent: {
        //width: Dimensions.get("screen").width,
        height: 188
    },
})
export default OrderFollowAtPlace
