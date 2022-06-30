import React, { useEffect, useRef, useState } from 'react'
import { ScrollView, StyleSheet, KeyboardAvoidingView, View, Text, Dimensions, TouchableOpacity, TextInput, NativeSyntheticEvent, NativeScrollEvent } from 'react-native'
import { useSharedValue } from 'react-native-reanimated'
//import Adresse from '../components/Adresse'
import Adresse2 from '../components/AdresseOrder'
// import {  } from 'react-native-gesture-handler'
import BackIconTwo from '../components/buttons/backTwo'
import HeaderOrder from '../components/Header'
import NextStep from '../components/nextStep'
import NextStep2 from '../components/nextStep2'
import PaymentsOptions from '../components/paymentsOptions'
import PopUpOne from '../components/PopUpOne'
import PopUpTwo from '../components/PopUpTwo'
import { useStores } from '../models/rootStore'
import { Colors } from '../tools'
import axios from 'axios'
import { Button } from 'react-native-paper'

interface Props {
    navigation: any
}
const test_contact = {
    name: "Zapupa Victorovich",
    phone: "+79819147002",
    address: "Москва , Малышева, д. 20"
}

const test_contac_pims = {
    name: "Admin",
    phone: "+78534324242",
    address: "Москва , Никольская, д. 10"
}
var claim_id: any;
var request_status: string;

async function GetInfo(params:string) {
    if(params){
        await fetch( 'https://b2b.taxi.yandex.net/b2b/cargo/integration/v2/claims/info?claim_id='+params,{
            method: 'post',
            headers:{
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer AQAAAABbyFZXAAVM1VNZION7A0cqsZ69tYFESYc`,
                    'Connection': 'keep-alive',
                    'Content-Length':'0',
                    'Accept-Encoding': 'gzip, deflate, br',
                    'Accept': '*/*',
                    'Accept-Language': 'ru/ru'
                }
        }).then((res) => {
            return res.json()
        }).then((data) => {
            
            // console.log(data.status);
        })
    }else{
        return console.log(claim_id ,' : zakaz ne sozdan')
    }
}
async function CreateOrder(item,request_id,ad,con, comment ,store) {
    
    
    if(!claim_id)
      await  fetch( 'https://b2b.taxi.yandex.net/b2b/cargo/integration/v2/claims/create?request_id='+request_id,{
            method: 'post',
            headers:{
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer AQAAAABbyFZXAAVM1VNZION7A0cqsZ69tYFESYc`,
                    'Connection': 'keep-alive',
                    'Accept-Encoding': 'gzip, deflate, br',
                    'Accept': '*/*',
                    'Accept-Language': 'ru/ru'
                },
            body:JSON.stringify({
                    client_requirements: {
                        cargo_options: ["thermobag"],
                        taxi_class: "courier"
                    },
                    comment: comment,
                    emergency_contact: {
                    name: con[0].name,
                    phone: con[0].phone
                    },
                    items: 
                        item
                    ,
                    optional_return: false,
                    route_points: [
                        {
                        address: ad[0],
                        contact: {
                            name: con[0].name,
                            phone:  con[0].phone
                        },
                        pickup_code: "893422",
                        point_id: 1,
                        skip_confirmation: false,
                        type: "source",
                        visit_order: 1
                        },{
                        address: ad[1],
                        contact: {
                            name: con[1].name,
                            phone:  con[1].phone
                        },
                        pickup_code: "893422",
                        point_id: 2,
                        skip_confirmation: false,
                        type: "destination",
                        visit_order: 2
                        }
                    ],
                    skip_act: false,
                    skip_client_notify: false,
                    skip_door_to_door: false,
                    skip_emergency_notify: false
                
            })
        }).then((res) => {
            
            return res.json()
        }).then((data) =>{
            
            // console.log('let: /=',data['id'],' : ', data)
            return store = data['id']
        })
        
        
        
            
        
//    let sendItem =  axios({
//         method: 'post',
//         baseURL: 'https://b2b.taxi.yandex.net/b2b/cargo/integration/v2/claims/create?request_id='+request_id,
//         timeout: 1000,
//         headers:{
//             'Content-Type': 'application/json',
//             'Authorization': `Bearer AQAAAABbyFZXAAVM1VNZION7A0cqsZ69tYFESYc`,
//             'Connection': 'keep-alive',
//             'Accept-Encoding': 'gzip, deflate, br',
//             'Accept': '*/*',
//             'Accept-Language': 'ru/ru'
//         },
//         data: JSON.stringify(item)
//     })
    
}
/*
    url:https://b2b.taxi.yandex.net/b2b/cargo/integration/
    headers { 
    Authorization: Bearer AQAAAABbyFZXAAVM1VNZION7A0cqsZ69tYFESYc
    Content-Type: application/json
    Accept-Language: ru/ru
}*/



const Order2 = ({ navigation }: Props) => {
    let payload = navigation.state.params;
    const { ordersStore, AddonsStore, ConfigsStore, usersStore,AddressStore,ShopsStore } = useStores();
    const [Options, setOptions] = useState([false, true]);
    const scroller = useRef(null);
    const [promoCode, setPromoCode] = useState("");
    const [opendelete, setOpenDelete] = useState(false);
    const [openNEXT, setOpenNEXT] = useState(false);
    const [_checkout_payload, setCheckout_payload] = useState({})
    const [Addresse, setAddresse] = useState({
        comment: "",
        addresse: ""
    });

    const [activeAddress, setActiveAddress] = useState<any>(usersStore.delivery ?
        AddressStore.getActive() :
        ShopsStore.getActive())
    const [activeAddress2, setActiveAddress2] = useState<any>(usersStore.delivery ?
            AddressStore.getActive() :
            ShopsStore.getActive())
   // const [AddressState, setAddressState] = useState(true);
    useEffect(() => {
        usersStore.delivery ?
            setActiveAddress(AddressStore.getActive()) :
            setActiveAddress(ShopsStore.getActive());

            setActiveAddress2(AddressStore.getActive())//for order to go
        // console.log(ordersStore.checking(0));
        setCheckout_payload({
            // total:ordersStore.checking( Number(payload.delivery?.price.substring(0, payload.delivery?.price.length - 1))  || 0),
            total: ordersStore.total(),
            duration: payload.delivery?.duration,
            orderid: payload?.orderid,
            isdelivery: payload?.isdelivery,
            orders: payload?.orders,
            option: Options,
            comment: Addresse.comment
        })
    }, [Addresse])
    const scrollY = useSharedValue(0)
    const scrollhandler = (ev:NativeSyntheticEvent<NativeScrollEvent>)=>{
        ev.preventDefault()
        scrollY.value = ev?.nativeEvent.contentOffset.y;
    }
    //fake requests 

    
    let item = [];
    for(let i = 0 ; i<payload.orders.length; i++){
        

        item[i] = {
            cost_currency: "RUB",
            cost_value: String(payload.orders[i].price).split('₽').join(""),
            droppof_point: 2,
            extra_id: String(payload.orders[i].product_id),
            pickup_point: 1,
            quantity: Number(payload.orders[i].count),
            title: String(payload.orders[i].name)
        }
    }
    let address = []
    address[0] = {
        coordinates: [Number(activeAddress.cordinations.split(',')[1]),Number(activeAddress.cordinations.split(',')[0])],
        building: activeAddress.bulding,
        building_name: activeAddress.loacation,
        city: activeAddress.city,
        comment: "Pims",
        country: "Российская Федерация",
        description: activeAddress.city+", Россия",
        fullname: activeAddress.city+", "+activeAddress.street+", "+activeAddress.building,
        sflat: String(activeAddress.flat),
        sfloor: String(activeAddress.floor)
    }
    address[1] = {
        //coordinates: Number(usersStore.cords.lon) != -122.406417 ? [Number(usersStore.cords.lat),Number(usersStore.cords.lon)] : [37.7397754 ,55.7007108],
        coordinates:[37.7397754 ,55.7007108],
        building: "20",
        building_name: "Oldi",
        city:"Москва",
        comment: "OLDI domishko takoi",
        country: "Российская Федерация",
        description: "Москва, Россия",
        door_code: "Ohrannic",
        fullname: "Москва, ул. Малышева,д. 20",
        sflat: "2",
        sfloor: "4"
    }
    let contact= [];
    contact[0] = {
        
        name: "Pims Manager",
        phone: "+78534324242"
    }
    contact[1] = {
        name: usersStore.name ? usersStore.name : test_contact.name,
        phone: usersStore.phone ? usersStore.phone : test_contact.phone
    }

    // let send_data = {};
    // if(item.length > 0 && contact.length > 0 && address.length == 2){
    //     send_data = {
    //         client_requirements:{
    //             assign_robot:false,
    //             pro_courier:false,
    //             taxi_class:"courier"
    //         },
    //     comment:"Kak to raz pupa i lupa poluchali zarplatu",
    //     emergency_contact: {
    //         name: "Artemi",
    //         phone: "+79859950535"
    //     },
    //     items: item,
    //     optional_return: false,
    //     route_points: [
    //         {
    //             address: address[0],
    //             contact: contact[1],
    //             pickup_code: "893422",
    //             point_id: 1,
    //             skip_confirmation: false,
    //             type: "source",
    //             visit_order: 1

    //         },{
    //             address: address[1],
    //             contact: contact[0],
    //             pickup_code: "893422",
    //             point_id: 2,
    //             skip_confirmation: false,
    //             type: "destination",
    //             visit_order: 2
    //         }
    //     ],
    //     skip_act: false,
    //     skip_client_notify:false,
    //     skip_door_to_door: false,
    //     skip_emergency_notify:false,
    //     }
    
        
    // }
    // console.log(usersStore.last_delivery_id)

    //fake requests
    return (
        <KeyboardAvoidingView style={styles.Orders} behavior="padding">
           
            <ScrollView
                style={styles.scroll}
                contentContainerStyle={styles.contentContainerStyle}
                automaticallyAdjustContentInsets={true}
                contentInsetAdjustmentBehavior={"automatic"}
                showsVerticalScrollIndicator={false}
                horizontal={false}
                scrollEventThrottle={16}
                stickyHeaderIndices={[0]}
                ref={scroller}
            >
                 <HeaderOrder scrolly={scrollY} setOpenDelete={setOpenDelete} nav={navigation} orderid={"302-02"} />
                <TouchableOpacity style={styles.backBar} onPress={() => navigation.navigate("Orders")}>
                    <BackIconTwo style={{
                        marginHorizontal: 5
                    }} />
                    <Text style={{
                        fontFamily: "SF Pro Text",
                        fontSize: 15,
                        fontWeight: "300",
                        color: Colors.darkBlue,
                        marginHorizontal: 10,
                    }}>
                        Назад
                    </Text>
                </TouchableOpacity>
                <Adresse2 setAddresse={setAddresse} Addresse={Addresse} />
                <View style={styles.paymentswrapper}>
                    <Text style={styles.titlepayments}>
                        Способ оплаты
                    </Text>
                    <PaymentsOptions Options={Options} setOptions={setOptions} />
                </View>
                <View style={styles.promoCode}>
                    <Text style={styles.promoTitle}>
                        Промокод
                    </Text>
                    <TextInput allowFontScaling={false} placeholderTextColor={Colors.darkBlue} style={styles.input2} onChange={(d) => setPromoCode(d.nativeEvent.text)} placeholder={"Введите промокод"} value={promoCode} />
                </View>
                {/* <NextStep navigation={navigation} /> */}
                <NextStep2 payload={_checkout_payload}
                    setOpenNEXT={setOpenNEXT} navigation={navigation} />
                <Button onPress={()=> CreateOrder(item,payload?.orderid,address,contact,Addresse.comment,usersStore.last_delivery_id)}>
                        <Text>Test Send</Text>
                </Button>
                <Button onPress={()=>GetInfo(claim_id)}>
                        <Text>Get Info</Text>
                </Button>
            </ScrollView>
            {opendelete && <PopUpOne setOpenDelete={setOpenDelete} />}
            {openNEXT && <PopUpTwo payload={_checkout_payload} nav={navigation} setOpenNEXT={setOpenNEXT} />}
        </KeyboardAvoidingView>
    )
}
const styles = StyleSheet.create({
    promoTitle: {
        fontFamily: "SF Pro Display",
        fontSize: 15,
        fontWeight: "bold",
        marginHorizontal: 30,
        marginVertical: 5
    },
    promoCode: {
        width: Dimensions.get("screen").width - 10,
        height: 126,
        justifyContent: "center",
        //    alignItems:"center"
    },
    input2: {
        width: Dimensions.get("screen").width - 10,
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
    Orders: {
        backgroundColor:"#fff",
            flex:1,
            paddingTop:"7%",
        alignItems: "center",
    },
    titlepayments: {
        fontFamily: "SF Pro Display",
        fontSize: 15,
        fontWeight: "bold",
        color: Colors.darkBlue,
        marginHorizontal: 20,
        marginVertical: 20
    },
    paymentswrapper: {
        width: Dimensions.get("screen").width - 10,
        height: 248,
        borderBottomWidth: .5,
        // marginHorizontal:15,
        borderTopWidth: .5,
        borderBottomColor: "#ccc",
        borderTopColor: "#ccc",
        flexDirection: "column",
    },
    backBar: {
        width: Dimensions.get("screen").width - 30,
        height: 56,
        flexDirection: "row",
        justifyContent: "flex-start",
        paddingHorizontal: 5,
        alignItems: "center",
        borderBottomColor: "#ccc",
        borderBottomWidth: .4,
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
export default Order2
