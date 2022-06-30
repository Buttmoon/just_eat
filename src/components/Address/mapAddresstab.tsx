import { View, Text, StyleSheet, Pressable, Dimensions,Vibration,Animated as AnimatedRN } from 'react-native'
import React, { useEffect, useReducer, useState } from 'react'
import Animated, { Extrapolate, interpolate, useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated'
import { clickhaptic, Fonts, LoadData, Shadows, togglehaptic } from '../../tools'
import { useStores } from '../../models/rootStore'
import { AddressType, Slogans } from '../../models/Address/Address'
import SelectButton from './SelectButton'
import Editicon from './EditIcon'
import { Colors } from "../../tools"
import { onSnapshot } from 'mobx-state-tree'
import PlusIcon from './PlusIcon'
import { NavigationRoute, NavigationScreenProp } from 'react-navigation'
import { ReactNativeDraggablePanelRef } from 'react-native-draggable-panel/dist/DraggablePanel'
import CloseIcon from '../buttons/CloseIcon'
type Props = {
    nav: NavigationScreenProp<NavigationRoute<any>, any>,
    dragRef: React.RefObject<ReactNativeDraggablePanelRef>
}
type PropsAddres = {
    l?: AddressType,
}
let g_nav;

const Address = ( { l, ...props }: PropsAddres ) => {
    const { AddressStore } = useStores()
    const [active, setActive] = useState<boolean>(!!l?.status as boolean)
    useEffect(() => {
        let dispose = onSnapshot(AddressStore, (snap) => {
            let found = snap.list.find(e => e.id == l?.id);
            setActive(!!found?.status)
        })
        return () => dispose()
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
    const ChangeStatus = () => {
        setActive((s) => {
            if (l?.id) AddressStore.changeStatus(l?.id, !s);
            return !s;
        })
        togglehaptic()
    }

    const [Checking , setChecking] = useState<boolean>(true)
    if(Checking){
    return (
        <Animated.View
            onTouchStart={() => setProgress(1)}
            onTouchEnd={() => setProgress(0)}
            style={[{
                height: 105,
                // width: "100%",
                marginHorizontal: 16,
                flexDirection: "row",
                justifyContent:"center",
                alignItems: "center",
                marginVertical: 10,
                backgroundColor: "#fff",
                borderRadius: 24,
                shadowColor: "#000",
                shadowOffset: {
                    width: 0,
                    height: 0,
                },
                shadowOpacity: .1,
                shadowRadius: 9,
                elevation: 10,
            }, scale]}>
            <SelectButton
                setActive={ChangeStatus}
                style={{
                    // backgroundColor: "#e2e2e2",
                    // padding: 5,
                    marginHorizontal: 10
                }}
                status={active} id={l?.id} />
            <Pressable style={{
                flexDirection: "column",
                flex: 1.2,
                backgroundColor: Colors.transparent,
                paddingHorizontal: 3,
                height: "100%",
                justifyContent: "center",
            }} onPress={ChangeStatus}>
                <Text
                    style={{
                        fontFamily: Fonts.regular,
                        fontWeight: "800",
                        fontSize: 16,
                        paddingBottom: 2,
                        color: "#000"
                    }}
                >
                    {l?.route + ", " + l?.home}
                </Text>
                <Text allowFontScaling={false} style={{
                    fontFamily: Fonts.regular,
                    fontSize: 12,
                    fontWeight: "600",
                    color: Colors.gray
                }}>
                    {l?.appartement ? Slogans.appartement + " " + l?.appartement : ""}
                    {l?.etage ? ", " + Slogans.etage + " " + l.etage : ""}
                </Text>
            </Pressable>
            <Pressable onPress={()=>{
                clickhaptic()
                if(l){
                    setChecking(false)

                    AddressStore.removeAddress(l.id)
                }
                //removeAddress
            }} style={{
                position:"relative",
                top:4,
                flex: .2,
                marginRight:25,
               
            }}>
                <CloseIcon size={70} style={{
                }}/>
                {/* <Editicon /> */}
            </Pressable>
        </Animated.View>
    )}else{
        return(<></>
        //     <Animated.View
        //     onTouchStart={() => setProgress(1)}
        //     onTouchEnd={() => setProgress(0)}
        //     style={[{
        //         height: 65,
        //         // width: "100%",
        //         marginHorizontal: 16,
        //         flexDirection: "row",
        //         // justifyContent: "space-around",
        //         alignItems: "center",
        //         marginVertical: 10,
        //         backgroundColor: "#fff",
        //         borderRadius: 24,
        //         shadowColor: "#000",
        //         shadowOffset: {
        //             width: 0,
        //             height: 0,
        //         },
        //         shadowOpacity: .06,
        //         shadowRadius: 9,
        //         elevation: 10,
        //     }, scale]}>
        //     <SelectButton
        //         setActive={ChangeStatus}
        //         style={{
        //             // backgroundColor: "#e2e2e2",
        //             // padding: 5,
        //             marginHorizontal: 10
        //         }}
        //         status={active} id={l?.id} />
        //     <Pressable style={{
        //         flexDirection: "column",
        //         flex: 1.2,
        //         backgroundColor: Colors.transparent,
        //         paddingHorizontal: 3,
        //         height: "100%",
        //         justifyContent: "center",
        //     }} onPress={ChangeStatus}>
        //         <Text
        //             style={{
        //                 fontFamily: Fonts.regular,
        //                 fontWeight: "800",
        //                 fontSize: 16,
        //                 paddingBottom: 2,
        //                 color: "#000"
        //             }}
        //         >
        //             {l?.route + ", " + l?.home}
        //         </Text>
        //         <Text style={{
        //             fontFamily: Fonts.regular,
        //             fontSize: 12,
        //             fontWeight: "600",
        //             color: Colors.gray
        //         }}>
        //             {l?.appartement ? Slogans.appartement + " " + l?.appartement : ""}
        //             {l?.etage ? ", " + Slogans.etage + " " + l.etage : ""}
        //         </Text>
        //     </Pressable>
        //     <Pressable onPress={()=>{
        //         if(l){
        //             setChecking(true)
        //             AddressStore.removeAddress(l.id)
        //         }
        //         //removeAddress
        //     }} style={{
        //         flex: .2,
        //         marginRight:20
        //     }}>
        //         <CloseIcon size={70} />
        //         {/* <Editicon /> */}
        //     </Pressable>
        // </Animated.View>
        )
    }
}
const { width, height } = Dimensions.get("screen")
const MapAddresstab = ({ nav, dragRef, ...props }: Props) => {
    const stores = useStores(); const { AddressStore } = stores;
    const progress = useSharedValue(0);
    const opacityAnimation = useAnimatedStyle(() => {
        let opacity = interpolate(progress.value, [0, 1], [1, .5], Extrapolate.CLAMP)
        return {
            opacity
        }
    })
    const [AddShows,setAddShows] = useState<boolean | undefined>()
    g_nav=nav;
    const goToMap = ()=>{
        progress.value = withSpring(0, {
            stiffness: 350
        })
        nav.navigate("Map", {ref:dragRef})
        // AnimatedRN.timing(dragRef.current?.animatedValue as AnimatedRN.Value,{
        //     duration:100,
        //     toValue:0,
        //     useNativeDriver:true
        // }).start()
        dragRef.current?.hide()
    }
    return (
        <Animated.View style={styles.wrapper}>
            <Animated.ScrollView style={{
                height: "100%",
                position: "relative"
            }}
                contentContainerStyle={{
                    paddingHorizontal: 0,
                    flexDirection: "column",
                    justifyContent: "flex-start",
                    alignItems: "center"
                }}
                bounces={false}
                // stickyHeaderIndices={[0]}
                horizontal={false}
                showsVerticalScrollIndicator={false}
                automaticallyAdjustContentInsets
                contentInsetAdjustmentBehavior={"automatic"}
            >
                <View style={styles.header}>
                    <Text allowFontScaling={false} style={styles.headerTitle}>Мои адреса</Text>
                </View>
                
                {
                    
                    (AddShows ? AddressStore.ListAddress() ? AddressStore.ListAddress() : [] : AddressStore.ListAddress() ? AddressStore.ListAddress() : []).map((addr, i) => {
                        return (
                            <Address  key={i} l={addr as AddressType}   />
                        )
                    } )
                }
                <Animated.View
                    onTouchEnd={()=>{
                        try {
                            nav.navigate('Map')
                            console.log('No Errors')
                            dragRef.current?.hide()
                        } catch (error) {
                            console.log("error for navigate: ",error)
                        }
                    }}
                    onTouchStart={(_) => {
                        progress.value = withSpring(1, {
                            stiffness: 350
                        })
                        clickhaptic()
                    }}
                    style={[styles.addAddress, opacityAnimation]}>
                    <PlusIcon style={{
                        margin: 16,
                        // backgroundColor:"#ccc"
                    }} />
                    <Text allowFontScaling={false} style={{
                        fontFamily: Fonts.regular,
                        fontWeight: "700",
                        fontSize: 16
                    }}>
                        Добавить новый адрес
                    </Text>
                </Animated.View>
            </Animated.ScrollView>
        </Animated.View>
    )
}
const styles = StyleSheet.create({
    wrapper: {
        position: "relative",
        width: "100%",
        height: "100%",
        overflow: "hidden",
        // paddingHorizontal: 16
    },
    header: {
        width: "100%",
        paddingVertical: 10,
        paddingHorizontal: 16
    },
    headerTitle: {
        fontFamily: Fonts.regular,
        fontWeight: "700",
        fontSize: 23
    },
    addAddress: {
        height: 65,
        width: "100%",
        // backgroundColor:"#ccc",
        marginBottom: 50,
        marginHorizontal: 16,
        flexDirection: "row",
        justifyContent: "flex-start",
        paddingLeft: 16,
        alignItems: "center"
    }
})
export default MapAddresstab