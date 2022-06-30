import { onSnapshot } from 'mobx-state-tree';
import React, { useEffect, useState } from 'react'
import { View, Text, StyleSheet, TouchableOpacity, TouchableOpacityProps, Dimensions, Alert } from 'react-native'
import { Extrapolate, interpolate, useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { PASSWORD_TINKOFF, TERMINAL_TINKOFF, MERCHANT_ID_TINKOFF, PUBLIC_KEY_TINKOFF, TERMINAL_KEY_TINKOFF_PRO, PASSWORD_TINKOFF_PRO, PUBLIC_KEY_TINKOFF_PRO } from "react-native-dotenv"
// import { TouchableOpacity } from 'react-native';
import Svg, { Path, Rect, SvgProps, Text as TextSVG } from 'react-native-svg';
import { useStores } from '../models/rootStore';
import Animated from "react-native-reanimated";
import { TouchableWithoutFeedback } from 'react-native-gesture-handler';
import { clickhaptic, Colors, Fonts, formatter, makeid, paymentstatus, paymentstatusApple } from '../tools';
import { DraggablePanelRef } from 'react-native-draggable-panel';
// import { nextTick } from 'process';
import { status } from '../tools/status';
import ASDK, { ASDKDesignConfiguration, navigationBarStyles } from 'rn-asdk-tinkoff';
import { MyCheck } from '../models/Orders/orders';
import { _resetGlobalState } from 'mobx';


const pv_numeric ="+79117602342+79161633502+79999797515+79859950535+79110801047";

interface Props {
    navigation?: any,
    payload?: any,
    paymentPanel?: React.MutableRefObject<any>,
    setEnabled: any
}
const { width, height } = Dimensions.get("screen");
// console.log("terminal_tinkof : ",TERMINAL_TINKOFF);
const wait = (fn: () => void, n: number) => new Promise((res, rej) => { fn(); setTimeout(() => res("ok"), n) })
// const Tinkoff = new ASDK({
//     test: false,
//     terminal: TERMINAL_TINKOFF,
//     password: PASSWORD_TINKOFF,
//     publicKey: PUBLIC_KEY_TINKOFF,
//     appleMerchantId: MERCHANT_ID_TINKOFF,
//     enableCardScanner: true,
//     design: {
//         payButtonTitle: "Подтвердить",
//         navigationBarColor: "225 225 225 0.8",
//         navigationBarStyle: navigationBarStyles.black,
//         navigationBarItemsTextColor: "28 28 28 0.87"
//     } as ASDKDesignConfiguration
// });
const Tinkoff = new ASDK({
    test: false,
    terminal: TERMINAL_KEY_TINKOFF_PRO,
    password: PASSWORD_TINKOFF_PRO,
    publicKey: PUBLIC_KEY_TINKOFF,
    appleMerchantId: PUBLIC_KEY_TINKOFF_PRO,
    design: {
        payButtonTitle: "Подтвердить",
        navigationBarColor: "0 0 0 1",
        navigationBarStyle: navigationBarStyles.blackOpaque,
    } as ASDKDesignConfiguration
});


const AnimatedTouchable = Animated.createAnimatedComponent(TouchableWithoutFeedback)
const NextStepNew = ({ setEnabled, navigation, paymentPanel, payload }: Props) => {
    const { ordersStore, ChecksStore, usersStore } = useStores()
    const [total, settotal] = useState<any>(null);
    const progress = useSharedValue(0)
    let _payload = {
        id: makeid(10),
        methods: payload?.methods,
        isdelivery: usersStore.delivery,
        orderid: payload?.payload?.orderid,
        promo: payload?.promo,
        promocode: payload?.promocode,
        status: status.inprocess,
        date: new Date(),
        price: String(total),
        orders: payload?.payload?.orders.map((e: any) => e = {
            id: e.id,
            count: e.count,
            img: e.img,
            name: e.name,
            options: (e.options || [])?.map((s: any) => s = {
                name: s.name,
                price: String(s.price)
            }),
            product_id: String(e.product_id),
            price: e.price
        })
    } as MyCheck
    if(usersStore.delivery)
    _payload.orders.push({
            id: "0d0e0l0i0v1i0r0y",
            count: 1,
            img: "delivery",
            name:"Доставка",
            options: [],
            product_id: "0d0e0l0i0v1i0r0y",
            price: ordersStore.delivery_price
    })

    const [check,setChechek] =useState<boolean>(false);
   
    
    
    useEffect(() => {
        // console.log(paymentPanel);
        // console.log("payload:", payload.payload.orders[1].options[0]);
        if(usersStore.phone)
        if(pv_numeric.indexOf(usersStore.phone.split(" ").join("").split("(").join("").split(")").join("").split("-").join("")) != -1)
        setChechek(true)
        settotal(ordersStore.total());
        let disposer = onSnapshot(ordersStore, (newSnapshot) => {
            // console.info("Got new snapshot:", newSnapshot)
            //  settotal(0)
            settotal(ordersStore.total())
            //  newSnapshot.list.forEach((e)=>{
            //    settotal(Number(e.price.substring(0, e.price.length - 1)) + total)
            //  })
        })
        return () => {
            disposer()
        };
    }, []);
    /* const animations = useAnimatedStyle(() => {
        return {
            shadowColor: "#000",
            shadowOffset: {
                width: 0,
                height: 0,
            },
            shadowOpacity: 0.30,
            shadowRadius: interpolate(progress.value, [0, 1], [2.2, 3.0], Extrapolate.CLAMP)
        }
    }) */
    function AcceptOrder(params: string){
        fetch("https://b2b.taxi.yandex.net/b2b/cargo/integration/v1/claims/accept?claim_id="+params,{
            method:"post",
            headers:{
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer AQAAAABbyFZXAAVM1VNZION7A0cqsZ69tYFESYc`,
                    'Connection': 'keep-alive',
                    'Accept-Encoding': 'gzip, deflate, br',
                    'Accept': '*/*',
                    'Accept-Language': 'ru/ru'
            },
            body:JSON.stringify({
                version: 1
            })
            }).then((res)=>{
                return res.json()
            }).then((data)=>{
                console.log(data)
            })
    }

    return (
        <Animated.View
            style={[styles.nextstep]}>
            <BasketIcon style={{
                marginHorizontal: 10
            }} />
            <Text allowFontScaling={false} style={{
                flex: .95,
                fontFamily: "SF Pro Display",
                fontSize: 15,
                fontWeight: "bold",
                color: "#000000",
                paddingLeft: 5
            }}>{total ? formatter.format(total) : "0.00 ₽"}</Text>
            {/* <NextStepIcon onPress={() => navigation.navigate("Order2", { ...payload })} /> */}
            <NextStepIcon onPress={async () => {
                // navigation.navigate("OrderFollow2", { payload, paymentPanel })
                // paymentPanel?.current.hide()
                if (_payload?.methods[0]) {
                    wait(() => {
                        paymentPanel?.current.hide()
                    }, 500).then(() => {
                        let _price = Number(total);
                        let _title = _payload.orders.map(e => e.name).join(" | ");
                        Tinkoff.payWithApplePay({
                            amount: _price,
                            appleMerchantId: MERCHANT_ID_TINKOFF,
                            description: "ООО \"ПИМС\"",
                            orderId: _payload.orderid,
                            customerKey:String(usersStore.phone).replace(/[^a-zA-Z]/g,""),
                            additionalPaymentData:{
                                Phone:usersStore.phone
                            },
                            receiptData:{
                                Email:"contact@s1-pimstea.ru",
                                Taxation:"osn",
                                Items:payload?.payload?.orders.map((e: any) => e = {
                                    Quantity: Number(e.count),
                                    Price:Number(String(e.price).replace(/[^0-9]/g, "")),
                                    Amount:Number(String(e.price).replace(/[^0-9]/g, ""))*Number(e.count)*100,
                                    Name: e.name,
                                    Tax:"vat0",
                                })
                            }
                        }).then((res) => {
                            ChecksStore.pushCheck(_payload)
                                .then((_res) => {
                                    if (res.status) {
                                        ordersStore.ConcelOrders().then(() => {
                                            
                                            usersStore.delivery ? navigation.navigate("OrderFollow", { payload, paymentPanel }) : navigation.navigate("OrderFollow2", { payload, paymentPanel })
                                            paymentPanel?.current.hide()
                                            
                                        })
                                    } else {
                                        Alert.alert("Платеж не завершен", "Попробуйте еще раз с помощью другого метода")
                                    }
                                })
                                .catch((err) => {
                                    // console.log(err);
                                    Alert.alert("Платеж не завершен", "Попробуйте еще раз с помощью другого метода")
                                })
                        })
                            .catch((err) => {
                                // console.log(err);
                                Alert.alert("Платеж не завершен", "Попробуйте еще раз с помощью другого метода")
                            })
                    })
                } else if (_payload?.methods[1]) {
                    let _price = Number(total);
                    let _title = _payload.orders.map(e => e.name).join(" | ");
                    wait(() => {
                        paymentPanel?.current.hide()
                    }, 500).then(() => {
                        let b = String(usersStore.phone).replace(/[^a-zA-Z]/g, "");
                        let a = {
                            amount: 1,
                            //amount: 1,
                            title: "ООО \"ПИМС\"",
                            description: _title,
                            orderId: _payload.orderid,
                            customerKey: String(usersStore.phone).replace(/[^a-zA-Z]/g, ""),
                            additionalPaymentData: {
                                Phone: usersStore.phone
                            },
                            receiptData: {
                                Phone: usersStore.phone,
                                Taxation: "osn",
                                // Items: _payload?.orders.map((e: any) => e = {
                                //     Quantity: Number(e.count),
                                //     Name: e.name,
                                //     Amount: e.name != "Доставка" ? Number(e.count)*Number(String(e.price).replace(/[^0-9]/g, ""))*100 : Number(String(e.price)),
                                //     Tax: "none",
                                //     Price: e.name != "Доставка" ? Number(String(e.price).replace(/[^0-9]/g, ""))*100 : Number(String(e.price))
                                // })
                                Items:  [{
                                    Quantity: 1,
                                    Name: "Chai",
                                    Amount: 100,
                                    Tax: "none",
                                    Price: 100
                                }]
                            }
                        }

                        console.log(a);
                        console.log("");
                        console.log(b ?  "nein" : "ja");

                        // console.log(check)
                        // console.log(check.receiptData)
                        // console.log(check.receiptData.Items)
                        //chceck test 4000 0000 0000 0101
                        Tinkoff.payWithCard( check ? {
                            amount: 1,
                            //amount: 1,
                            title: "ООО \"ПИМС\"",
                            description: _title,
                            orderId: _payload.orderid,
                            customerKey: String(usersStore.phone).replace(/[^a-zA-Z]/g, ""),
                            additionalPaymentData: {
                                Phone: usersStore.phone
                            },
                            receiptData: {
                                Phone: usersStore.phone,
                                Taxation: "osn",
                                // Items: _payload?.orders.map((e: any) => e = {
                                //     Quantity: Number(e.count),
                                //     Name: e.name,
                                //     Amount: e.name != "Доставка" ? Number(e.count)*Number(String(e.price).replace(/[^0-9]/g, ""))*100 : Number(String(e.price)),
                                //     Tax: "none",
                                //     Price: e.name != "Доставка" ? Number(String(e.price).replace(/[^0-9]/g, ""))*100 : Number(String(e.price))
                                // })
                                Items:  [{
                                    Quantity: 1,
                                    Name: "Chai",
                                    Amount: 100,
                                    Tax: "none",
                                    Price: 100
                                }]
                            }
                        }: {
                            amount: _price,
                            //amount: 1,
                            title: "ООО \"ПИМС\"",
                            description: _title,
                            orderId: _payload.orderid,
                            customerKey: String(usersStore.phone).replace(/[^a-zA-Z]/g, ""),
                            additionalPaymentData: {
                                Phone: usersStore.phone
                            },
                            receiptData: {
                                Phone: usersStore.phone,
                                Taxation: "osn",
                                Items: _payload?.orders.map((e: any) => e = {
                                    Quantity: Number(e.count),
                                    Name: e.name,
                                    Amount: e.name != "Доставка" ? Number(e.count)*Number(String(e.price).replace(/[^0-9]/g, ""))*100 : Number(String(e.price)),
                                    Tax: "none",
                                    Price: e.name != "Доставка" ? Number(String(e.price).replace(/[^0-9]/g, ""))*100 : Number(String(e.price))
                                })
                                // Items:  [{
                                //     Quantity: 1,
                                //     Name: "Test",
                                //     Amount: 100,
                                //     Tax: "none",
                                //     Price: 100
                                // }]
                            }
                        } ).then((res) => {
                            console.log("ss",res)

                            ChecksStore.pushCheck(_payload)
                                .then((_res) => {
                                    if (res && (res.status == "CONFIRMED" || res.status == paymentstatus.CHECKING)) {
                                        if(usersStore.delivery)
                                            AcceptOrder(usersStore.claim_id)

                                        ordersStore.ConcelOrders().then(() => {
                                          usersStore.delivery ? navigation.navigate("OrderFollow", { payload, paymentPanel }) : navigation.navigate("OrderFollow2", { payload, paymentPanel })
                                            paymentPanel?.current.hide()
                                            
                                        })
                                    } else {
                                        Alert.alert("Платеж не завершен", "Попробуйте еще раз с помощью другого метода")
                                    }
                                })
                                .catch((err) => {
                                    console.log("dsd",err);
                                    Alert.alert("Платеж не завершен", "Попробуйте еще раз с помощью другого метода")
                                })
                        })
                            .catch((err) => {
                                // [Error: Not sufficient funds]
                                console.log("errood",err);
                                Alert.alert("Платеж не завершен", "Попробуйте еще раз с помощью другого метода")
                            })
                    })

                }

                clickhaptic()
            }} />
        </Animated.View>
    )
}
const styles = StyleSheet.create({
    nextstep: {
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 0,
        },
        shadowOpacity: 0.10,
        shadowRadius: 2.0,
        marginVertical: 20,
        alignSelf: "center",
        width: width * .9,
        height: 50,
        borderRadius: 100,
        backgroundColor: "#fff",
        flexDirection: "row",
        alignItems: "center",
        position: "absolute",
        bottom: 50,
        paddingLeft: 5,
    },
    price: {

    },
    icon: {

    }
})
function NextStepIcon(props: TouchableOpacityProps) {

    return (
        <TouchableOpacity {...props} style={{
            width: 140,
            height: 40,
            backgroundColor: Colors.biskyBlue,
            borderRadius: 40,
            justifyContent: "space-around",
            alignItems: "center"
        }}>
            <Text allowFontScaling={false} style={{
                fontFamily: Fonts.regular,
                fontSize: 16,
                fontWeight: "800",
                color: Colors.white,
                textAlign: "center"
            }}>
                Оплатить
            </Text>
        </TouchableOpacity>
    );
}

function BasketIcon(props: SvgProps) {
    return (
        <Svg
            width={24}
            height={24}
            fill="none"
            {...props}
        >
            <Path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M7.25 7.25v-.12a4.75 4.75 0 119.5 0v.12h1.501c.571 0 1.056.419 1.14.984l.218 1.493c.43 2.938.43 5.924 0 8.862a3.135 3.135 0 01-2.779 2.664l-.629.065c-2.793.29-5.609.29-8.402 0l-.629-.065a3.135 3.135 0 01-2.779-2.664 30.565 30.565 0 010-8.862l.219-1.493a1.151 1.151 0 011.139-.984H7.25zm3.94-3.267a3.25 3.25 0 014.06 3.147v.12h-6.5v-.12a3.25 3.25 0 012.44-3.147zM7.25 8.75V11a.75.75 0 001.5 0V8.75h6.5V11a.75.75 0 001.5 0V8.75h1.2l.175 1.194c.409 2.794.409 5.633 0 8.428a1.635 1.635 0 01-1.45 1.39l-.629.064c-2.69.28-5.402.28-8.092 0l-.63-.065a1.635 1.635 0 01-1.449-1.39 29.067 29.067 0 010-8.427L6.05 8.75h1.2z"
                fill="#13202F"
            />
        </Svg>
    );
}

export default NextStepNew
