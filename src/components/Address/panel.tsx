import { BlurView } from "@react-native-community/blur";
import React, { useEffect, useRef, useState } from "react";
import { Dimensions, NativeScrollEvent, NativeSyntheticEvent, Pressable, StyleSheet, Text, Animated as AnimatedRN, GestureResponderEvent, ScrollView } from "react-native"
import { DraggablePanelRef } from "react-native-draggable-panel";
import { ReactNativeDraggablePanelRef } from "react-native-draggable-panel/dist/DraggablePanel";
import Animated, { Extrapolate, interpolate, scrollTo, useAnimatedRef, useAnimatedStyle, useDerivedValue, useSharedValue, withSpring } from "react-native-reanimated"
import { NavigationRoute, NavigationScreenProp } from "react-navigation";
import { Slogans } from "../../models/Address/Address";
import { useStores } from "../../models/rootStore";
import { Colors, Fonts, LoadData, Shadows, togglehaptic } from "../../tools";
import ListLocations from "./ListLocations";
import MapAddresstab from "./mapAddresstab";
import SwicherBtns from "./swicherBtns";
interface Props {
    dragRef: React.RefObject<ReactNativeDraggablePanelRef>,
    nav: any
}
const { width, height } = Dimensions.get("screen")
const AnimatedPressable = Animated.createAnimatedComponent(Pressable);
export const AddressPanel = ({ dragRef, nav, ...props }: Props) => {
    const [tab, setTab] = useState<0 | 1>();
    // add scroll down in content (dragger)
    const stores = useStores()
    useEffect(() => {
        setTab(stores.usersStore.delivery ? 0 : 1)
        // let loader = new LoadData(stores);
        // loader.LoadAddresses()
    }, [])

    const progress0 = useSharedValue(0);
    const scaleAnimation = useAnimatedStyle(() => {
        return {
            transform: [{
                scale: interpolate(progress0.value, [0, 1], [1, .98], Extrapolate.CLAMP)
            }]
        }
    })
    const DeliverySubmmit = () => {
        stores.usersStore.setDelivery(!tab);
            if(!tab){
                let _l = stores.AddressStore.getActive();
                if(_l){
                    let _Address = `${_l?.route}${_l?.home}, ${_l?.appartement ? "," + Slogans.appartement + " " + _l?.appartement : ""} ${_l?.etage ? "," + Slogans.etage + " " + _l.etage : ""}`
                    stores.usersStore.setAddress(_Address);
                }
            } else {
                let _l = stores.ShopsStore.getActive();
                if(_l){
                    let _Address = `${_l?.location},${_l?.distance},${_l?.open},${_l?.colse}`
                    stores.usersStore.setAddress(_Address);
                }
            }    
            dragRef.current?.hide() 
    }
    const _pageY = useSharedValue(0);
    const _locationY = useSharedValue(0);
    const _scrollY = useSharedValue(0);
    const _scrollStartY = useSharedValue(0);
    const scroller = useAnimatedRef<any>()
    const scrollStart = (ev: GestureResponderEvent) => {
        ev.preventDefault()
        const { locationY, pageY } = ev.nativeEvent;
        _pageY.value = pageY
        _locationY.value = locationY
    }
    // const scroll = useSharedValue(0);
    //         useDerivedValue(() => { scrollTo(scroller, 0,scroll.value, true); });
    const onscroll = (ev: NativeSyntheticEvent<NativeScrollEvent>) => {
        ev.preventDefault();
        let { y } = ev.nativeEvent.contentOffset;
        let k = (height - ev.nativeEvent.layoutMeasurement.height) / 1.04;
        _scrollY.value = y;
        // if (y >= k) {
        //     // console.log(k, y);
        //     scroller.current.scrollTo({y:80})
        // }
    }
    const onscrollStart = (ev: NativeSyntheticEvent<NativeScrollEvent>) => {
        ev.preventDefault();
        let { y } = ev.nativeEvent.contentOffset;
        _scrollStartY.value = y;
    }
    // const onTouch = (ev:any)=>{
    //     console.log("panResponder:", ev);
    // }
    const scrollhandler = (ev: GestureResponderEvent) => {
        ev.preventDefault()
        const { locationY, pageY } = ev.nativeEvent;
        // scrollY.value = y
        let y = (1 - (((pageY * 1.08) - (height / 3) - (_pageY.value) / 2) / height))
        // let y = -locationY/height;
        if (y < 1) {
            if (pageY > _pageY.value && _scrollY.value == 0) {
                // console.log(locationY, pageY, _scrollY.value, _scrollStartY.value);
                // AnimatedRN.spring(dragRef.current?.animatedValue as AnimatedRN.Value, {
                //     toValue:y,
                //     bounciness:200,
                //     useNativeDriver:true,
                //     speed:5
                // }).start()
                dragRef.current?.animatedValue.setValue(y)
            }
        }
    }
    const scrollhandlerEnd = (ev: GestureResponderEvent) => {
        ev.preventDefault()
        const { locationY, pageY } = ev.nativeEvent;
        let y = (1 - (((pageY * 1.3) - (height / 3) - (_pageY.value) / 2) / height))
        if (y < 0.60) {
            if (_scrollY.value == 0) AnimatedRN.timing(dragRef.current?.animatedValue as AnimatedRN.Value, {
                toValue: 0,
                duration: 300,
                useNativeDriver: true
            }).start()
            // console.log(y);
            dragRef.current?.hide()
        } else {
            AnimatedRN.spring(dragRef.current?.animatedValue as AnimatedRN.Value, {
                toValue: 1,
                bounciness: 200,
                useNativeDriver: true,
                speed: 5
            }).start()
        }
    }   
    return (
        <>
            <Animated.ScrollView
                scrollEventThrottle={16}
                contentInsetAdjustmentBehavior={"automatic"}
                automaticallyAdjustContentInsets
                style={styles.wrapper}
                onScroll={onscroll}
                ref={scroller}
                onScrollBeginDrag={onscrollStart}
                // canCancelContentTouches={true}
                onTouchStart={scrollStart}
                showsVerticalScrollIndicator={false}
                onTouchMove={scrollhandler}
                onTouchEnd={scrollhandlerEnd}
                stickyHeaderIndices={[0]}
                bounces={false}
                scrollToOverflowEnabled={true}
                overScrollMode="never"
                contentContainerStyle={styles.content}>
                {/* <BlurView 
            blurType=""
            style={{
                width:"100%",
                height:64,
                position:"absolute",
            }}>
                <BlurView style={{
                
            }}
            blurType={"regular"}
            > */}
                <Animated.View style={{
                    width: width,
                    height: 70,
                    backgroundColor: "#fff",
                    position: "absolute",
                    borderTopLeftRadius: 24,
                    borderTopRightRadius: 24,
                    overflow: "hidden",
                    paddingTop: 10,
                    paddingBottom: 0
                }}>

                    <SwicherBtns setTab={setTab as any}  />
                </Animated.View>
                {/* </BlurView> */}
                {/* </BlurView> */}
                <Animated.View style={styles.tabs}>
                    {!tab && <MapAddresstab dragRef={dragRef} nav={nav} />}
                    {!!tab && <ListLocations />}
                </Animated.View>
            </Animated.ScrollView>
            <AnimatedPressable
            //pi[a]
                onPress={DeliverySubmmit}
                onPressIn={(_) => {
                    progress0.value = withSpring(1, {
                        stiffness: 300
                    })
                    togglehaptic()
                }}
                onPressOut={(_) => {
                    progress0.value = withSpring(0, {
                        stiffness: 300
                    })
                }}
                style={[styles.stickyBtn, scaleAnimation]}>
                <Text allowFontScaling={false} style={{
                    fontFamily: Fonts.regular,
                    fontSize: 17,
                    fontWeight: "800",
                    color: "#fff",
                    textAlign: "center",

                }}>
                    Готово
                </Text>
            </AnimatedPressable>
        </>
    )
}
const styles = StyleSheet.create({
    wrapper: {
        ...StyleSheet.absoluteFillObject,
        paddingTop: 15,
        position: "relative",
        overflow: "hidden",
        // backgroundColor:"#ccc",
        borderRadius: 24
    },
    stickyBtn: {
        position: "absolute",
        width: "92%",
        bottom: 50,
        alignSelf: "center",
        justifyContent: "center",
        alignContent: "center",
        height: 50,
        borderRadius: 24,
        backgroundColor: Colors.biskyBlue,
        ...Shadows.header,
        zIndex: 99
    },
    content: {
        flexDirection: "column",
        flex: 1,
        position: "absolute",
        top: 0,
        maxWidth: width,
        paddingBottom: 50
    },
    tabs: {
        width: width,
    }
})