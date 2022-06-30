import { onSnapshot } from 'mobx-state-tree';
import React, { useEffect, useRef, useState } from 'react'
import { View, Text, ScrollView, Dimensions, StyleSheet, Alert, NativeSyntheticEvent, NativeScrollEvent, TouchableOpacity, Pressable } from 'react-native'
import Animated, { Extrapolate, interpolate, useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import BackIconTwo from '../components/buttons/backTwo';
// import styled from 'styled-components';

// import DeliveryType from '../components/DeliveryType';
import Addons from '../components/details/Addons';
import HeaderOrder from '../components/Header';
import NextStep from '../components/nextStep';
import Order from '../components/Order';
import OrderDetail from '../components/OrderDetail';
import SwitcherLiquid from '../components/orders/SwitcherLiquid';
import OrdersHeader from '../components/OrdersHeader';
import PopUpOne from '../components/PopUpOne';
import { MyCheck } from '../models/Orders/orders';
import { PreOrdersType } from '../models/PreOrder/PreOrder';
// import OrderProps from '../components/Props';
// import SwitcherBtns from '../components/switcherBtns';
import { useStores } from '../models/rootStore';
import NoOrders_ from '../styledComponents/no-Orders';
import { clickhaptic, Colors, Fonts, formatter, formatter0, formatter1, generateOrderId, generateUUID, RussionDate, Shadows } from '../tools';
// import { TinkoffView } from '../tools/customView';

interface Props {
    navigation: any
}
const { width, height } = Dimensions.get("screen")
const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

const CheckDetail = ({ navigation }: Props) => {
    const scroller = useRef<ScrollView>(null);
    const { ChecksStore } = useStores();
    const progress = useSharedValue(0);
    const scale =  useAnimatedStyle(()=>{
        return {
            transform:[{
                scale:interpolate(progress.value, [0,1], [1,.97], Extrapolate.CLAMP)
            }]
        }
    })
    const setProgress =  (n:number)=>{
        progress.value = withSpring(n, {
            stiffness:200
        })
    }
    // const filtered = (list: any) => list.filter((d: any) => d.price != "бесплатно")
    const [check, setCheck] = useState<MyCheck>({} as any)
    useEffect(() => {
        // console.log(navigation.state.params.check);
        if (navigation.state.params.check) {
            setCheck(navigation.state.params.check)
        }
    }, [])
    const scrollY = useSharedValue(0)
    const scrollhandler = (ev: NativeSyntheticEvent<NativeScrollEvent>) => {
        ev.preventDefault()
        scrollY.value = ev?.nativeEvent.contentOffset.y;
    }
    const reducetosum = (l: any) => {
        let _lis = l.items.map((s: any) => s.price)
        // _lis.push("sss")
        return _lis.reduce((a: any, b: any) => Number(b) ? Number(a) + Number(b) : Number(a))
    }
    return (
        <SafeAreaView mode="padding" style={{
            backgroundColor: "#fff",
            // position:"relative",
            flex:1
        }}>
             {/* <AnimatedPressable
                onPressIn={()=>setProgress(1)}
                onPressOut={()=>setProgress(0)}
                onPress={() => {
                    clickhaptic()
                }}
                style={[{
                    width: width * .89,
                    height: 50,
                    position:"absolute",
                    bottom:50,
                    borderRadius: 100,
                    zIndex:99,
                    backgroundColor: Colors.biskyBlue,
                    alignSelf: "center",
                    justifyContent: "center",
                    alignItems: "center",
                }, scale]}>
                <Text style={{
                    fontFamily: Fonts.regular,
                    fontSize: 17,
                    fontWeight: "800",
                    color: "#fff",
                    textAlign: "center"
                }}>
                    Чат поддержки
                </Text>
            </AnimatedPressable> */}
            <Animated.View style={{
                width: width,
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "flex-start",
                backgroundColor: "#fff",
                shadowColor: "#000",
                shadowOffset: {
                    width: 0,
                    height: 6,
                },
                shadowOpacity: .02,
                shadowRadius: 5,

                elevation: 10,
                paddingBottom: 15,
            }}>
                <TouchableOpacity
                    onPress={() => {
                        navigation?.goBack()
                    }}
                    style={{
                        height: 24,
                        width: width / 3,
                        alignSelf: "flex-start",
                        // backgroundColor:"#ccc",
                        paddingVertical: 20,
                        display: "flex",
                        flexDirection: "row",
                        justifyContent: "flex-start",
                        alignItems: "center",
                    }}>
                    <TouchableOpacity
                        onPress={() => {
                            navigation?.goBack()
                        }}
                        style={{
                            marginLeft: 10,
                            width: 30,
                        }}>
                        <BackIconTwo fill={"#000"} size={30}
                        />
                    </TouchableOpacity>
                    <View style={{
                        width: 100,
                        height: 30,
                        // marginLeft: 50,
                        justifyContent: "center",
                        alignItems: "flex-start"
                        // alignSelf:"flex-start",
                    }}>
                        <Text allowFontScaling={false} style={{
                            fontFamily: Fonts.bold,
                            fontWeight: "700",
                            fontSize: 15,
                        }}>
                            Назад
                        </Text>
                    </View>
                </TouchableOpacity>
            </Animated.View>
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
            // stickyHeaderIndices={[0]}
            // onContentSizeChange={(contentWidth, contentHeight) => {
            //     scroller.current?.scrollToEnd({ animated: true });
            // }}
            >
                {/* <OrdersHeader scrolly={scrollY} nav={navigation} /> */}
                {/* <TinkoffView /> */}
                <View style={styles.orderslist}>
                    <CheckBlock check={navigation.state.params.check} />
                    <Animated.View style={{
                        width: "100%",
                        paddingHorizontal: 16,
                        height: 45,
                        justifyContent: "center",
                        alignItems: "center",
                        marginVertical: 5
                    }}>
                        <Text allowFontScaling={false} style={{
                            fontFamily: Fonts.bold,
                            fontSize: 15,
                            fontWeight: "700",
                        }}>
                            Состав заказа
                        </Text>
                    </Animated.View>
                    {
                        (navigation.state.params.check ? navigation.state.params.check : []).orders.map((order: any, i: number) => {
                            return <OrderDetail key={i} nav={navigation} img={order.img} id={order.id} name={order.name} options={order.options} count={order.count} price={order.price} product_id={order.product_id} />
                        })
                    }
                </View>
                
            </ScrollView>
           
        </SafeAreaView>
    )
}
const CheckBlock = ({ check }: {
    check: MyCheck
}) => {
    return (
        <Animated.View
            style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
                marginTop: 16,
                paddingHorizontal: 16,
                borderBottomColor: "#E3E5E8",
                borderBottomWidth: 1
            }}
        >
            <View style={{
                flexDirection: "column",
                justifyContent: "flex-start",
                alignContent: "center",
                paddingBottom: 26,
                width: "70%",
                // backgroundColor:"#ccc"
            }}>
                <Text allowFontScaling={false} style={{
                    fontFamily: Fonts.bold,
                    fontSize: 15,
                    fontWeight: "700"
                }}>
                    {
                        "Заказ - Nº: " + check.orderid + ""
                    }
                </Text>
                <Text allowFontScaling={false} style={{
                    fontFamily: Fonts.bold,
                    fontSize: 12,
                    fontWeight: "400",
                    color: Colors.gray,
                    paddingVertical: 3
                }}>
                    {
                        RussionDate.format(check.date)
                    }
                </Text>
            </View>
            <View style={{
                width: "25%",
                height: "100%",
                justifyContent: "flex-start",
                alignItems: "center"
            }}>
                <Text allowFontScaling={false} style={{
                    fontFamily: Fonts.bold,
                    fontSize: 15,
                    fontWeight: "700"
                }}>
                    {
                        formatter1.format(Number(check.price))
                    }
                </Text>
            </View>
        </Animated.View>
    )
}
const styles = StyleSheet.create({
    scroll: {
        height: height,
        // backgroundColor:"#ccc"
    },
    orderslist: {
        width: width,
        height: "100%",
        // paddingHorizontal:16
        // justifyContent:"center",
        // alignItems: "center",
        // backgroundColor:"#ccc"
    },
    Orders: {
        flex: 1,
        //justifyContent:"center",
        alignItems: "center",
        // backgroundColor: "#fff"
    },
    contentContainerStyle: {
        // flex: 1,
        width: width,
        justifyContent: "center",
        alignItems: "center",

        // backgroundColor: "#ccc",
        paddingBottom: height * .2
        //   justifyContent:"center"
    },
    scrollcontent: {
        // width: Dimensions.get("screen").width,
        height: 188
    },
    boxMore: {
        width: Dimensions.get("screen").width,
        height: 240,
        // marginBottom:60,
    },
    scrollmore: {
        maxWidth: Dimensions.get("screen").width,
        height: 188,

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
        <Text allowFontScaling={false} style={{
            color: Colors.biskyBlue,
            fontFamily: Fonts.bold,
            fontSize: 20,
        }}>
            Нет заказов
        </Text>
    </View>
)
export default CheckDetail
