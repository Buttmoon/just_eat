import { onSnapshot } from 'mobx-state-tree';
import React, { useEffect, useRef, useState } from 'react'
import { View, Text, ScrollView, Dimensions, StyleSheet, NativeSyntheticEvent, NativeScrollEvent, Pressable, TextInput, KeyboardAvoidingView, LayoutChangeEvent, SnapshotViewIOSComponent } from 'react-native'
import { ReactNativeDraggablePanelRef } from 'react-native-draggable-panel/dist/DraggablePanel';
import Animated, { Extrapolate, interpolate, useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import SelectButton from '../components/Address/SelectButton';
import SwicherDelivery from '../components/Address/swicherDelivery';
import PlusIcon from '../components/mapComponents/PlusIcon';
import Draggable, { DraggablePanelRef } from "react-native-draggable-panel";
import HeaderOrder from '../components/Header';
import NextStep from '../components/nextStep';
import Order from '../components/Order';
import PopUpOne from '../components/PopUpOne';
import { Slogans } from '../models/Address/Address';
import { useStores } from '../models/rootStore';
import NoOrders_ from '../styledComponents/no-Orders';
import { checkDevice, clickhaptic, Colors, Fonts, makeOrderId } from '../tools';
import { AddressPanel } from '../components/Address/panel';
import Svg, { Path } from 'react-native-svg';
import { BlurView } from '@react-native-community/blur';
import { TouchableOpacity, TouchableWithoutFeedback } from 'react-native-gesture-handler';
import Paymenpanel from '../components/orderComponents/paymenpanel';
import Popup from '../components/registration/popup';
import Editicon from '../components/Address/EditIcon';
import { Button } from 'react-native-paper';

const { width, height } = Dimensions.get("screen")
type PropsAddres = {
    l?: any,
    click?: () => void,
    panelorders?: React.RefObject<ReactNativeDraggablePanelRef>
}
const AnimatedPressable = Animated.createAnimatedComponent(TouchableWithoutFeedback);

// const test_contact = {
//     name: "Zapupa Victorovich",
//     phone: "+79819147002",
//     address: "Москва , Малышева, д. 20"
// }

// const test_contact_pims = {
//     name: "Zapupa Victorovich",
//     phone: "+79859950535",
//     address: "Москва , Никольская, д. 10"
// }

var claim_id: any;
var address_to_delivery = {};
var address_from_delivery = {};
var item: any = [];
var contact: any = [];
var price_array = [];
var google_api_key = "AIzaSyAhCd1mxv56agdQv43Jw6Oj0ds3dsIqE8Mw";


async function GetPrePiceOfDelivery(item: any, address_from_delivery: any, address_to_delivery: any) {

    const { ordersStore } = useStores()
    await fetch('https://b2b.taxi.yandex.net/b2b/cargo/integration/v1/check-price', {
        method: 'post',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer AQAAAABbyFZXAAVM1VNZION7A0cqsZ69tYFESYc`,
            'Connection': 'keep-alive',
            'Content-Length': '0',
            'Accept-Encoding': 'gzip, deflate, br',
            'Accept': '*/*',
            'Accept-Language': 'ru/ru'
        },
        body: JSON.stringify({
            "items": item,
            "client_requirements": {
                "cargo_options": ["thermobag"],
                "pro_courier": false,
                "taxi_class": "courier"
            },
            "route_points": [
                { "coordinates": address_from_delivery.coordinates },
                { "coordinates": address_to_delivery.coordinates }],
            "skip_door_to_door": false
        })

    }).then((res) => {
        return res.json()
    }).then((data) => {
         console.log("data : ",address_from_delivery.id ," :" ,data )
        if (ordersStore.list.length != 0) {
            price_array.push({
                id: address_from_delivery.id,
                price: data.price
            })
            // console.log("price: ",data.price)
            // console.log("from fetch",price_array.sort())
            ordersStore.setDeliveryPrice(data.price)
        }
        else
            ordersStore.setDeliveryPrice("0")

    })

}
async function CreateOrder(item, request_id, ad, con, comment, orderid) {
    ad[0].comment = comment;
    const { usersStore } = useStores()


    //math.random here for create new order, if user exit of pay, and try to change items,
    if (!claim_id)
        await fetch('https://b2b.taxi.yandex.net/b2b/cargo/integration/v2/claims/create?request_id=' + request_id, {
            method: 'post',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer AQAAAABbyFZXAAVM1VNZION7A0cqsZ69tYFESYc`,
                'Connection': 'keep-alive',
                'Accept-Encoding': 'gzip, deflate, br',
                'Accept': '*/*',
                'Accept-Language': 'ru/ru'
            },
            body: JSON.stringify({
                client_requirements: {
                    cargo_options: ["thermobag"],
                    taxi_class: "courier"
                },
                comment: comment,
                emergency_contact: {
                    name: "Администратор",
                    phone: con[1].phone
                },
                items:
                    item
                ,
                optional_return: false,
                route_points: [
                    {
                        address: ad[1],
                        contact: {
                            name: "Администратор",
                            phone: con[1].phone
                        },
                        pickup_code: orderid,
                        point_id: 1,
                        skip_confirmation: false,
                        type: "source",
                        visit_order: 1
                    }, {
                        address: ad[0],
                        contact: {
                            name: con[0].name,
                            phone: con[0].phone.split(' ').join("").split('(').join("").split(')').join("").split('-').join("")
                        },
                        pickup_code: orderid,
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
        }).then((data) => {
            //console.log(data)

            usersStore.setClaim(data['id'])
            usersStore.setLAstOrderId(orderid)
            //console.log('let: /=',,' : ', data)
        })
    //console.log(usersStore.claim_id)
}

type NearOne = {
    name: string;
    dist: number;
    from: string;
    phone: string;
}

var NearOneVaribale : NearOne;

const Address_ = ({ panelorders, click, ...props }: PropsAddres) => {
    const { AddressStore, usersStore, ShopsStore } = useStores()
    const [activeAddress, setActiveAddress] = useState<any>(usersStore.delivery ?
        AddressStore.getActive() :
        ShopsStore.getActive())
    const [AddressState, setAddressState] = useState(true);
    const { ordersStore } = useStores();
    NearOneVaribale = { name: "", dist: 0, from: "", phone: "" };
    useEffect(() => {
        usersStore.delivery ?
            setActiveAddress(AddressStore.getActive()) :
            setActiveAddress(ShopsStore.getActive());
        /**
         *  ShopsStore.getActive()
         *  id: string;
         *  image: string | null;
         *  distance: string | null;
         *  location: string | null;
         *  unit: string | null;
         *  colse: string | null;
         *  open: string | null;
         *  status: boolean; 
         */
        if (AddressStore.getActive() || ShopsStore.getActive()) {
            setAddressState(false)
        }
        let dispose = onSnapshot(usersStore, (snap) => {
            if (usersStore.delivery) {
                setActiveAddress(AddressStore.getActive())
                setAddressState(false)
            } else {
                setActiveAddress(ShopsStore.getActive())
                setAddressState(false)
            }
        })
        let dispose0 = onSnapshot(AddressStore, (snap) => {
            usersStore.delivery ?
                setActiveAddress(AddressStore.getActive()) :
                setActiveAddress(ShopsStore.getActive());
        })
        let dispose1 = onSnapshot(ShopsStore, (snap) => {
            usersStore.delivery ?
                setActiveAddress(AddressStore.getActive()) :
                setActiveAddress(ShopsStore.getActive());
        })

        return () => {
            dispose()
            dispose0()
            dispose1()
        }
    }, [])
    const progres = useSharedValue(0);
    const scale = useAnimatedStyle(() => {
        return {
            transform: [{
                scale: interpolate(progres.value, [0, 1], [1, .98], Extrapolate.CLAMP)
            }]
        }
    })
    const setProgress = (n: number) => {
        progres.value = withSpring(n, {
            stiffness: 150
        })
    }
    const [near,setNear] = useState<NearOne>()

    // && theNearOne.from != activeAddress.route
    if (activeAddress?.route && NearOneVaribale.from != activeAddress.route) {
        if (usersStore.delivery) {

            for (let i = 0; i < ordersStore.list.length; i++) {
                let title = ordersStore.list[i].name;
                if (ordersStore?.list[i].options.length > 0) {
                    for (let e = 0; e < ordersStore?.list[i].options.length; e++) {
                        title += " + " + ordersStore?.list[i].options[e].name
                    }
                }
                item[i] = {
                    cost_currency: "RUB",
                    cost_value: String(ordersStore.list[i].price).split('₽').join(""),
                    droppof_point: 2,
                    extra_id: String(ordersStore.list[i].product_id),
                    pickup_point: 1,
                    quantity: Number(ordersStore.list[i].count),
                    title: title
                }
            }

            contact[0] = {
                name: usersStore.name ? usersStore.name : "",
                phone: usersStore.phone ? usersStore.phone : ""

            }
            //let search a near one to delivery address
            // console.log("delivery to ",[Number(activeAddress?.coords.split(',')[1]), Number(activeAddress?.coords.split(',')[0])])
            
            ShopsStore.list.map((e) => {
                //console.log(e.location , " --- " , e.cordinations.split(",")[1] ,"pipska",e.cordinations.split(",")[0] )
                fetch(`https://metrix.s1-pimstea.ru/table/v1/driving/${Number(activeAddress?.coords.split(',')[1])},${Number(activeAddress?.coords.split(',')[0])};${e.cordinations.split(",")[1]},${e.cordinations.split(",")[0]}?annotations=distance`).then((data) => {
                    return data.json()
                }).then((body) => {
                    if (NearOneVaribale?.from != activeAddress.route) {
                    
                      setNear({
                            name: e.location,
                            dist: Number(body.distances[0][1]),
                            from: activeAddress.route,
                            phone: e.phone
                        })

                    }
                    else {
                        if (NearOneVaribale.dist > Number(body.distances[0][1])) {
                            setNear ( {
                                name: e.location,
                                dist: Number(body.distances[0][1]),
                                from: activeAddress.route,
                                phone: e.phone
                            })
                        }
                    }
                   

                    // console.log(e.location," --- ",body.distances[0][1])
                })
            })

            NearOneVaribale  = near;
            // console.log("the near one ", theNearOne)
            // let url = "https://maps.googleapis.com/maps/api/geocode/json?address=";
            if (usersStore.delivery)
                address_to_delivery = {
                    coordinates: activeAddress?.coords ? [Number(activeAddress?.coords.split(',')[1]), Number(activeAddress?.coords.split(',')[0])] : [56, 36],
                    building: activeAddress?.home ? activeAddress?.home : "Не указано",
                    city: activeAddress?.city ? activeAddress?.city : "Не указано",
                    street: activeAddress?.corpos ? activeAddress?.corpos : "Не указано",
                    comment: "OLDI domishko takoi",
                    country: "Российская Федерация",
                    description: activeAddress?.city ? String(activeAddress?.city) : "Не указано",
                    door_code: activeAddress?.tercom_code ? String(activeAddress?.tercom_code) : "Не указано",
                    fullname: activeAddress?.corpos ? activeAddress.city + ", " + activeAddress.corpos + "," + activeAddress.home : "Москва, Россия",
                    //fullname: data.results[0].formatted_address,
                    sflat: activeAddress?.appartement ? String(activeAddress?.appartement) : "Не указано",
                    sfloor: activeAddress?.etage ? String(activeAddress?.etage) : "Не указано"
                }
            var sort_address: any = [];
            contact[1] = {
                name: "Администратор",
                phone: NearOneVaribale?.phone
            }

            ShopsStore.list.forEach((element, i) => {
                // console.log("check",theNearOne)
                // console.log("check",element)

                if (NearOneVaribale?.name == element.location){
                    sort_address[0] = element;
                }

                // console.log("sort_address[0]",sort_address[0])
                // console.log("sort_address[0]",sort_address[0])
                // console.log("sort_address[0]",sort_address[0])
                // console.log("sort_address[0]",sort_address[0])
                // console.log("sort_address[0]",sort_address[0])
                // if(i == 0){
                //     sort_address[0] = element;
                // }else if(i => 1){
                //     if(Number(sort_address[0].distance) > Number(element.distance))
                //      sort_address[0]= element;
                // }                 
            })
            if (ordersStore.list.length > 0 && usersStore.delivery) {

                address_from_delivery = {
                    id: sort_address[0]?.id ? sort_address[0]?.id : "12345",
                    coordinates: [Number(sort_address[0]?.cordinations.split(",")[1]), Number(sort_address[0]?.cordinations.split(",")[0])],
                    building: sort_address[0]?.building,
                    city: sort_address[0]?.city,
                    street: sort_address[0]?.street,
                    country: "Российская Федерация",
                    description: "Москва, Россия, " + sort_address[0]?.location,
                    door_code: "Ohrannic",
                    fullname: "Москва, Россия," + sort_address[0]?.location,
                    sflat: String(sort_address[0]?.flat),
                    sfloor: String(sort_address[0]?.floor)
                }
                if (usersStore.delivery)
                    GetPrePiceOfDelivery(item, address_from_delivery, address_to_delivery);
            }
            else
                ordersStore.setDeliveryPrice("0")
        }
    }
    if (!usersStore.delivery) {
        ordersStore.setDeliveryPrice("0")
    }



    return !AddressState ?
        (
            <AnimatedPressable
                style={[{
                    height: 115,
                    // width: "100%",
                    // marginHorizontal: 16,
                    flexDirection: "row",
                    justifyContent: "space-around",
                    alignItems: "center",
                    marginVertical: 16,
                    backgroundColor: "#fff",
                    borderRadius: 24,
                    shadowColor: "#000",
                    shadowOffset: {
                        width: 0,
                        height: 0,
                    },
                    shadowOpacity: .05,
                    shadowRadius: 6,
                }, scale]}
                onPress={() => {
                    panelorders?.current?.show()

                }}
                onPressIn={() => setProgress(1)}
                onPressOut={() => {
                    setProgress(0)
                    clickhaptic()
                }}
            >
                <SelectButton
                    setActive={() => {
                        if (click) click()
                    }}
                    style={{
                        // backgroundColor: "#e2e2e2",
                        // padding: 5,
                        marginHorizontal: 10
                    }}
                    status={true} id={activeAddress?.id} />
                <Pressable style={{
                    flexDirection: "column",
                    flex: 1.2,
                    // backgroundColor: "red",
                    backgroundColor: Colors.transparent,
                    paddingHorizontal: 3,
                    height: "100%",
                    // borderWidth:1,
                    // borderColor:"black",
                    justifyContent: "center",
                    
                    
                }} onPress={() => {
                    if (click) click()
                }}>
                    <Text
                        allowFontScaling={false}
                        style={{
                            fontFamily: Fonts.regular,
                            fontWeight: "700",
                            fontSize: 16,
                            
                            // marginBottom:-16,
                            color: "#000",
                        }}
                    >
                        {usersStore.delivery ? activeAddress?.route ?
                            (activeAddress?.route + ", " + activeAddress?.home) : "Выбрать адрес доставки" :
                            (activeAddress?.location)}
                    </Text>
                    
                   {
                       activeAddress?.appartement == "" ? 
                        <Text allowFontScaling={false} style={{
                            marginTop:10,
                            fontFamily: Fonts.regular,
                            fontSize: 12,
                            fontWeight: "600",
                            color: Colors.gray
                        }}>
                            {usersStore.delivery ?
                                activeAddress?.appartement ? Slogans.appartement + " " + activeAddress?.appartement : "" :
                                activeAddress?.open + " - " + activeAddress?.colse + " : "
                            }
                            {usersStore.delivery ?
                                activeAddress?.etage ? ", " + Slogans.etage + " " + activeAddress.etage : "" :
                                activeAddress?.distance + " " + activeAddress?.unit}
                        </Text>
                        : <></>
                   }
                </Pressable>
                <Pressable style={{
                    flex: .2
                }}>
                    <Editicon />
                </Pressable>
            </AnimatedPressable>
        ) :
        (
            <AnimatedPressable
                onPressOut={() => {
                    progres.value = withSpring(1, {
                        stiffness: 350
                    })
                    clickhaptic()
                }}
                onPress={() => {
                    panelorders?.current?.show()
                    // setEnabled(false)
                }}
                onPressIn={() => {
                    progres.value = withSpring(1, {
                        stiffness: 350
                    })
                }}

                style={[styles.addAddress, scale]}>
                <PlusIcon color="#000" size={28} style={{
                    margin: 16,
                    // backgroundColor:"#ccc"
                }} />
                <Text allowFontScaling={false} style={{
                    fontFamily: Fonts.regular,
                    fontWeight: "600",
                    fontSize: 16,
                    color: "#000"
                }}>
                    Выбрать адрес
                </Text>
            </AnimatedPressable>
        )
}
interface Props {
    navigation: any
}
const AnimtedBlurView = Animated.createAnimatedComponent(BlurView);


/**
 * orders page --------------------------------------------------------
 */

const Orders = ({ navigation }: Props) => {
    const scroller = useRef<ScrollView>(null);
    const [isdeliveryOne, setIsdeliveryOne] = useState(true);
    const { ordersStore, AddonsStore, ConfigsStore, favsStore, usersStore, ShopsStore } = useStores();
    const [auth, setAuth] = useState<boolean>(false)
    const [isdelivery, setIsdelivery] = useState(false);
    const filtered = (list: any) => list.filter((d: any) => d.price != "бесплатно")
    const [orderid, setOrderid] = useState(makeOrderId());
    const [opendelete, setOpenDelete] = useState(false);
    const [listOrders, setListOrder] = useState<any[]>(filtered(ordersStore.orderslist()))
    const [payload, setPayload] = useState<any>({})
    const [enabled, setEnabled] = useState(true)
    const [enabled2, setEnabled2] = useState(false)

    // console.log(price_array)
    const progres = useSharedValue(0);

    useEffect(() => {



        checkDevice(usersStore.phone, usersStore.fingerPrint, () => {
            setAuth(true)
        }, () => {
            setAuth(false)
            usersStore.setFingerPrint(null)
            favsStore.flash()
            usersStore.setAvatar(null)
        })
        
        panelorders.current?.animatedValue.addListener((ev) => {
            if (ev.value === 0) {
                setEnabled(true)
            }
            if (ev.value === 1) {
                setEnabled(false)
            }
        })
        setPayload({
            isdelivery,
            delivery: Array.isArray(ConfigsStore.listDelivery) && ConfigsStore.listDelivery.length > 0 ? ConfigsStore.listDelivery[isdeliveryOne ? 1 : 0] : {},
            orders: ordersStore.orderslist(),
            orderid
        })
        let dispatch = onSnapshot(ordersStore, (snaps) => {
            setListOrder(filtered(snaps.list))
        })
        return () => {
            dispatch()
            panelorders.current?.animatedValue.removeAllListeners()
        }
    }, [])


    const paymentPanel = useRef<DraggablePanelRef | any>(null)
    const scrollY = useSharedValue(0)
    const scrollhandler = (ev: NativeSyntheticEvent<NativeScrollEvent>) => {
        ev.preventDefault()
        scrollY.value = ev?.nativeEvent.contentOffset.y;
    }
    const [comment, setComment] = useState("");
    const closeAndShowPanel = () => {
        navigation.navigate("Home", {
            OPEN: "panel"
        })
    }
    const initiallayoutY = useSharedValue(0);
    const panelorders = useRef<DraggablePanelRef>(null)
    let orderid2 = orderid.split(":").join("").substring(0, orderid.length - 2);

    // console.log("")
    // console.log("")
    // console.log(address_to_delivery)
    // console.log("")
    // console.log("")
    // console.log(address_from_delivery);
    if (enabled2)
        CreateOrder(item, navigation.state.key, [address_to_delivery, address_from_delivery], contact, comment, orderid2)
    if (!usersStore.delivery)
        ordersStore.setDeliveryPrice("0")

    return (
        <>
            <Animated.View style={[{
                backgroundColor: "#fff",
                flex: 1,
                paddingTop: "7%",
            }]}>
                <KeyboardAvoidingView
                    enabled={enabled}
                    keyboardVerticalOffset={20}
                    behavior="height">
                    <ScrollView
                        style={styles.scroll}
                        contentContainerStyle={styles.contentContainerStyle}
                        automaticallyAdjustContentInsets={true}
                        contentInsetAdjustmentBehavior={"automatic"}
                        showsVerticalScrollIndicator={false}
                        scrollEventThrottle={16}
                        onScroll={scrollhandler}
                        nestedScrollEnabled={true}
                        horizontal={false}
                        ref={scroller}
                        stickyHeaderIndices={[0]}
                        onLayout={(ev: LayoutChangeEvent) => {
                            ev.preventDefault()
                            // console.log(ev.nativeEvent.layout);
                            initiallayoutY.value = ev.nativeEvent.layout.height;
                            // initiallayoutY
                        }}
                        onTouchEnd = {()=>{
                            setEnabled2(false)
                        }}
                        onContentSizeChange={(contentWidth, contentHeight) => {
                            scroller.current?.scrollToEnd({ animated: true });
                        }}
                    >
                        <HeaderOrder showOrderId={listOrders.length > 0} close={closeAndShowPanel} scrolly={scrollY} setOpenDelete={setOpenDelete} nav={navigation} orderid={orderid} />
                        <View style={styles.orderslist}>
                            {
                                listOrders.length > 0 ?
                                    listOrders.map((l, i) => (
                                        <Order key={i} nav={navigation} {...l} />
                                    )) :
                                    <NoOrders_ />
                            }
                        </View>
                        <Animated.View style={{
                            width: width,
                            flexDirection: "column",
                            paddingHorizontal: 16,
                            paddingVertical: 16
                        }}>
                            <Text allowFontScaling={false} style={{
                                fontFamily: Fonts.regular,
                                fontWeight: "700",
                                fontSize: 15,
                                marginBottom: 16,
                                marginLeft: 3

                            }}>
                                Получение
                            </Text>
                            <TouchableOpacity style={{
                                borderRadius: 30,
                                width: width * .925,
                                height: height * .055,
                                backgroundColor: "#F1F6FA",
                                alignItems: "center",
                                justifyContent: "center"
                            }}
                                onPressOut={() => {
                                    progres.value = withSpring(1, {
                                        stiffness: 350
                                    })
                                    clickhaptic()
                                }}
                                onPress={() => {
                                    panelorders?.current?.show()
                                    // setEnabled(false)
                                }}
                                onPressIn={() => {
                                    progres.value = withSpring(1, {
                                        stiffness: 350
                                    })
                                }}>
                                <View style={{
                                    width: width * .9,
                                    height: height * .0447,
                                    backgroundColor: "#fff",
                                    borderRadius: 30,
                                    alignItems: "center",
                                    justifyContent: "center"
                                }}>
                                    <Text style={{
                                        fontWeight: "700",
                                        fontFamily: Fonts.regular,
                                        fontSize: 15
                                    }}>{usersStore.delivery ? "Доставка" : "С собой"}</Text>
                                </View>

                            </TouchableOpacity>
                            {/* <SwicherDelivery setIsdelivery={setIsdelivery} isdelivery={isdelivery} /> */}
                            <Address_ panelorders={panelorders} />
                            {
                                usersStore.delivery && ordersStore.list.length > 0 ? <View
                                    style={{
                                        width: "100%",
                                        height: "26.62%",
                                        padding: 16,
                                        justifyContent: "flex-start",
                                        marginBottom: -110
                                    }}
                                >
                                    <Text allowFontScaling={false}
                                        style={{
                                            fontSize: Dimensions.get("window").width * 0.04,
                                            fontWeight: "400",
                                        }}
                                    >
                                        Доставка
                                    </Text>
                                    <Text allowFontScaling={false}
                                        style={{
                                            fontSize: Dimensions.get("window").width * 0.043,
                                            fontWeight: "700",
                                        }}
                                    >
                                        {ordersStore.delivery_price ? ordersStore.delivery_price + "₽" : "0.00₽"}
                                    </Text>
                                    <Text
                                        allowFontScaling={false}
                                        style={{
                                            color: "#98A0A9",
                                            fontSize: Dimensions.get("window").width * 0.025,
                                            fontWeight: "500",
                                        }}
                                    >
                                        Заказ доставит курьер Яндекс</Text>
                                </View> : <></>
                            }
                        </Animated.View>
                        <Animated.View
                            onLayout={(ev) => {
                                ev.preventDefault()
                                initiallayoutY.value = ev.nativeEvent.layout.y
                            }}
                            style={[{
                                width: width,
                                paddingHorizontal: 16,
                                borderTopLeftRadius: 24,
                                borderTopRightRadius: 24,
                                paddingVertical: 10,
                                height: 200
                            }]}>
                            <Text allowFontScaling={false} style={styles.textADS}>Комментарий</Text>
                            <View style={styles.input2Wrapper}>
                                <TextInput
                                    allowFontScaling={false}
                                    returnKeyType="done"
                                    placeholderTextColor={Colors.gray} style={styles.input}
                                    onChange={(d) => {
                                        setComment(d.nativeEvent.text)
                                    }}
                                    placeholder={"Оставить у консьержа"} value={comment} />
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
                            {/* <Button onPress={()=>{
                        navigation.navigate("OrderFollow")
                    }}><Text>Pipa</Text></Button> */}

                        </Animated.View>
                    </ScrollView>
                </KeyboardAvoidingView>
                {opendelete && <PopUpOne setOpenDelete={setOpenDelete} />}
                
                <NextStep navigation={navigation} setEnabled={setEnabled} paymentPanel={paymentPanel} payload={payload} setSecondEnabled={setEnabled2}/>
            </Animated.View>
            <Draggable
                initialHeight={height * .9}
                borderRadius={24}
                ref={panelorders}>
                <AddressPanel nav={navigation} dragRef={panelorders} />
            </Draggable>
            <Draggable

                borderRadius={24}
                initialHeight={height * .6}
                expandable
                ref={paymentPanel}>
                {
                    usersStore.fingerPrint ?
                        <Paymenpanel nav={navigation} setEnabled={setEnabled} draggerRef={paymentPanel} payload={payload} /> :
                        <Popup nav={navigation} setEnabled={setEnabled} draggerRef={paymentPanel} />
                }
            </Draggable>
        </>
    )
}
const styles = StyleSheet.create({
    scroll: {
        height: Dimensions.get("screen").height
    },
    orderslist: {
        marginTop: 30
    },
    addAddress: {
        height: 65,
        width: "100%",
        marginBottom: 50,
        flexDirection: "row",
        justifyContent: "flex-start",
        paddingLeft: 16,
        alignItems: "center",
        marginVertical: 16
    },
    Orders: {
        flex: 1,
        alignItems: "center",
        backgroundColor: "#fff"
    },
    contentContainerStyle: {
        alignItems: "center",
        paddingBottom: height * .2
    },
    scrollcontent: {
        height: 188
    },
    textADS: {
        fontFamily: "SF Pro Display",
        fontSize: 15,
        fontWeight: "bold",
        color: "#13202F",
        alignSelf: "flex-start",
        marginLeft: 3
    },
    boxMore: {
        width: Dimensions.get("screen").width,
        height: 240,
    },
    scrollmore: {
        maxWidth: Dimensions.get("screen").width,
        height: 188,

    },
    input2Wrapper: {
        width: "100%",
        height: 52,
        borderRadius: 100,
        marginVertical: 7,
        alignSelf: "center",
    },
    input: {
        width: "100%",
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
    textmore: {
        fontFamily: "SF Pro Display",
        fontSize: 15,
        fontWeight: "bold",
        color: Colors.darkBlue,
        textAlign: "left",
        width: Dimensions.get("screen").width,
        paddingHorizontal: 20,
        marginVertical: 10,
    },
})
const NoOrders = () => (
    <View style={{
        width: Dimensions.get("screen").width,
        height: 100,
        backgroundColor: Colors.white,
        justifyContent: "center",
        alignItems: "center"
    }}>
        <Text style={{
            color: Colors.biskyBlue,
            fontFamily: Fonts.bold,
            fontSize: 20,
        }}>
            Нет заказов
        </Text>
    </View>
)
export default Orders
