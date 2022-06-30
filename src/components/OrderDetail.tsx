import { onSnapshot } from 'mobx-state-tree'
import React, { useEffect, useState } from 'react'
import { View, Text, Image, TouchableOpacity, StyleSheet, ImageURISource, TouchableOpacityProps, Dimensions, Pressable, TouchableNativeFeedback, Alert, Vibration } from 'react-native'
import { TouchableWithoutFeedback } from 'react-native-gesture-handler'
import Animated, { Extrapolate, interpolate, useAnimatedProps, useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated'
import Svg, { Path, Rect } from 'react-native-svg'
import { useStores } from '../models/rootStore'
import { clickhaptic, Colors, formatter1, makeid } from '../tools'

const { width, height } = Dimensions.get("screen");
interface Props {
    img: string,
    id: string,
    name: string,
    count: number,
    price: string,
    product_id: any,
    options?: any,
    nav?: any
}
const AnimatedSvg = Animated.createAnimatedComponent(Svg)
const Minus = (props: TouchableOpacityProps) => (
    <TouchableOpacity {...props}>
        <Svg width="32" height="32" viewBox="0 0 32 32" fill="none">
            <Rect width="32" height="32" rx="16" fill="white" />
            <Path fill-rule="evenodd" clip-rule="evenodd" d="M11 15.25C10.5858 15.25 10.25 15.5858 10.25 16C10.25 16.4142 10.5858 16.75 11 16.75C19.2366 16.75 12.7634 16.75 21 16.75C21.4142 16.75 21.75 16.4142 21.75 16C21.75 15.5858 21.4142 15.25 21 15.25C12.9522 15.25 19.0478 15.25 11 15.25Z" fill="#98A0A9" />
            <Rect x="0.5" y="0.5" width="31" height="31" rx="15.5" stroke="#98A0A9" stroke-opacity="0.3" />
        </Svg>
    </TouchableOpacity>
)
const Plus = (props: any) => {
    let progress = useSharedValue(0);
    const setProgress = (n: number) => {
        progress.value = withSpring(n, {
            stiffness: 300
        })
        if (n === 1) {
            progress.value = withSpring(0, {
                stiffness: 300
            })
        }
    }
    const scale = useAnimatedStyle(() => {
        return {
            transform: [{
                scale: interpolate(progress.value, [0, .5, 1], [1, .92, 1], Extrapolate.CLAMP)
            }]
        }
    })
    return (
        <Pressable onPressIn={() => setProgress(.5)}
            onPressOut={() => setProgress(1)} {...props}>
            <AnimatedSvg style={scale} width="32" height="32" viewBox="0 0 32 32" fill="none">
                <Rect width="32" height="32" rx="16" fill="white" />
                <Path fill-rule="evenodd" clip-rule="evenodd" d="M16.75 11C16.75 10.5858 16.4142 10.25 16 10.25C15.5858 10.25 15.25 10.5858 15.25 11V15.25H11C10.5858 15.25 10.25 15.5858 10.25 16C10.25 16.4142 10.5858 16.75 11 16.75H15.25V21C15.25 21.4142 15.5858 21.75 16 21.75C16.4142 21.75 16.75 21.4142 16.75 21V16.75H21C21.4142 16.75 21.75 16.4142 21.75 16C21.75 15.5858 21.4142 15.25 21 15.25H16.75V11Z" fill="black" />
                <Rect x="0.5" y="0.5" width="31" height="31" rx="15.5" stroke="#98A0A9" stroke-opacity="0.3" />
            </AnimatedSvg>
        </Pressable>
    )
}

const OrderDetail = ({
    id,
    img,
    name,
    count,
    price,
    product_id,
    options,
    nav
}: Props) => {
    const [num, setNum] = useState(Number(count));
    const { ordersStore, catalogsStore } = useStores()
    useEffect(() => {
        ordersStore.setOrderCount(id, num)
    }, [num]);
    const progress = useSharedValue(0);
    const scale = useAnimatedStyle(() => {
        return {
            transform: [{
                scale: interpolate(progress.value, [0, 1], [1, .97], Extrapolate.CLAMP)
            }]
        }
    })
    const [product, setProduct] = useState<any>({});
    useEffect(() => {
        let _pr = catalogsStore.findOne({ id: product_id });
        setProduct(_pr)
        let dispatch = onSnapshot(catalogsStore, (snap) => {
            let _All = Array().concat(snap.Catalogs?.map((e: any) => e.products)).flat();
            setProduct(_All.find(e => e.id == product_id) || {})
        })
        return () => dispatch()
    }, [])
    const setProgress = (n: number) => {
        progress.value = withSpring(n, {
            stiffness: 300
        })
    }
    if(name ==  "Доставка")
        img ="https://res.cloudinary.com/dqfdxmdcn/image/upload/v1654004161/82018_yku6cw.png"
        
    const [remove, setRemove] = useState(false);
    return (
        <TouchableOpacity style={styles.order}
        onPress={() => {
            if(name!= "Доставка")
            nav.navigate("Home", {
                OPEN: "panel",
                STATE:makeid(10),
                payload: {
                    id,
                    img,
                    name,
                    count,
                    price,
                    product_id,
                    options,
                }
            })
            else
                Vibration.vibrate()
        }}
        onPressIn={() =>  {
            if(name!="")
                setProgress(1)
            else
                Vibration.vibrate()
        }}
        onPressOut={() => {
            if(name!="")
                setProgress(0)
            else
                Vibration.vibrate()
        }}
        >
            <TouchableNativeFeedback
                onPress={() => {
                    nav.navigate("Home", {
                        OPEN: "panel",
                        STATE:makeid(10),
                        payload: {
                            id,
                            img,
                            name,
                            count,
                            price,
                            product_id,
                            options,
                        }
                    })
                }}
                onPressIn={() => setProgress(1)}
                onPressOut={() => setProgress(0)}>
                <Animated.Image resizeMode="cover" resizeMethod="scale" source={{ uri: img }}
                    style={[styles.image, scale]} />
            </TouchableNativeFeedback>
            <View style={styles.info}>
                <Text allowFontScaling={false} style={styles.name}>
                    {name}
                </Text>

                <View style={{
                    flexDirection: "column",
                    // justifyContent:"space-around",
                    alignItems: "flex-start",
                }}>
                    {
                        (!!product && JSON.stringify(product) !== "{}") && product.tags.map((e: any, i: number) => (<Text allowFontScaling={false} key={i} style={styles.tagStyle}>{e}</Text>))
                    }
                    {
                        (options ? options : []).map((e: any, i: number) => (<Text allowFontScaling={false} key={"options" + i} style={styles.tagStyle}>{e.name}</Text>))
                    }
                </View>
                {/* <Animated.ScrollView
                    horizontal={true}
                    // snapToAlignment={"center"}
                    snapToInterval={120}
                    scrollEventThrottle={16}
                    overScrollMode={"auto"}
                    showsHorizontalScrollIndicator={false}
                    contentInsetAdjustmentBehavior={"automatic"}
                    automaticallyAdjustContentInsets={true}
                    // bounces={false}
                    contentContainerStyle={styles.tagsSlider}
                    style={styles.description}>
                    // TAGS WAS HERE LAST TIME
                </Animated.ScrollView> */}
            </View>
            <View style={styles.counter}>
                <Text allowFontScaling={false} style={styles.price} >
                    {name== "Доставка" ? formatter1.format(Number(price)) : formatter1.format(Number(price.replace(/[^0-9]/g, ""))) }
                </Text>
            </View>
        </TouchableOpacity>
    )
}
const Reset = ({ id }: { id?: any }) => {
    const { ordersStore } = useStores()
    const progress = useSharedValue(0);
    const scale = useAnimatedStyle(() => {
        return {
            transform: [{
                scale: interpolate(progress.value, [0, 1], [1, .97], Extrapolate.CLAMP)
            }]
        }
    })
    const setProgress = (n: number) => {
        progress.value = withSpring(n, {
            stiffness: 300
        })
    }
    const remove = () => {
        ordersStore.remove({ id })
    }
    return (
        <TouchableOpacity onPressIn={() => setProgress(1)}
            onPressOut={(() => {
                setProgress(0)
                remove()
            })}>
            <AnimatedSvg style={[{
                flex: 1,
            }, scale]}
                width="31" height="31" viewBox="0 0 24 24" fill="none">
                <Path
                    d="M10 2.25C9.58579 2.25 9.25 2.58579 9.25 3V3.75H5C4.58579 3.75 4.25 4.08579 4.25 4.5C4.25 4.91421 4.58579 5.25 5 5.25H19C19.4142 5.25 19.75 4.91421 19.75 4.5C19.75 4.08579 19.4142 3.75 19 3.75H14.75V3C14.75 2.58579 14.4142 2.25 14 2.25H10Z" fill="red" />
                <Path d="M13.0607 15L14.5303 16.4697C14.8232 16.7626 14.8232 17.2374 14.5303 17.5303C14.2374 17.8232 13.7626 17.8232 13.4697 17.5303L12 16.0607L10.5303 17.5303C10.2374 17.8232 9.76257 17.8232 9.46968 17.5303C9.17678 17.2374 9.17678 16.7626 9.46968 16.4697L10.9393 15L9.46967 13.5303C9.17678 13.2374 9.17678 12.7626 9.46967 12.4697C9.76256 12.1768 10.2374 12.1768 10.5303 12.4697L12 13.9393L13.4697 12.4697C13.7626 12.1768 14.2374 12.1768 14.5303 12.4697C14.8232 12.7626 14.8232 13.2374 14.5303 13.5303L13.0607 15Z" fill="red" />
                <Path fill-rule="evenodd" clip-rule="evenodd" d="M5.99142 7.91718C6.03363 7.53735 6.35468 7.25 6.73684 7.25H17.2632C17.6453 7.25 17.9664 7.53735 18.0086 7.91718L18.2087 9.71852C18.5715 12.9838 18.5715 16.2793 18.2087 19.5446L18.189 19.722C18.045 21.0181 17.0404 22.0517 15.7489 22.2325C13.2618 22.5807 10.7382 22.5807 8.25108 22.2325C6.95954 22.0517 5.955 21.0181 5.81098 19.722L5.79128 19.5446C5.42846 16.2793 5.42846 12.9838 5.79128 9.71852L5.99142 7.91718ZM7.40812 8.75L7.2821 9.88417C6.93152 13.0394 6.93152 16.2238 7.2821 19.379L7.3018 19.5563C7.37011 20.171 7.84652 20.6612 8.45905 20.747C10.8082 21.0758 13.1918 21.0758 15.5409 20.747C16.1535 20.6612 16.6299 20.171 16.6982 19.5563L16.7179 19.379C17.0685 16.2238 17.0685 13.0394 16.7179 9.88417L16.5919 8.75H7.40812Z" fill="red" />
            </AnimatedSvg>
        </TouchableOpacity>
    )
}
const styles = StyleSheet.create({
    order: {
        // width: Dimensions.get("screen").width - 25,
        width: "100%",
        // height: 120,
        flexDirection: "row",
        // justifyContent: "center",
        // marginHorizontal: 16,
        paddingHorizontal: 16,
        paddingVertical: 16,
        // backgroundColor:"#ccc"
    },
    description: {
        // backgroundColor: "#ccc",
        width: width * .7,
        maxHeight: 40,
    },
    tagsSlider: {
        // flex: 1,
        // flexDirection: "row",
        // flexWrap: "nowrap",
        // alignItems: "center",
        // borderRadius: 5,
        // width: "auto"
    },
    tagStyle: {
        color: Colors.gray,
        // backgroundColor: "#44444420",
        // borderRadius: 5,
        // marginHorizontal: 5,
        // paddingHorizontal: 10,
        paddingVertical: 4,
        overflow: "hidden",
        // shadowOffset:{
        //     width:0,
        //     height:0
        // },
        // shadowColor:"#444",
        // shadowOpacity:1,
        // shadowRadius:1,
        fontFamily: "SF Pro Display",
        fontSize: 13,
        fontWeight: '300',
        letterSpacing: 1
    },
    num: {
        fontFamily: "SF Pro Text",
        fontSize: 15,
        fontWeight: "bold",
        width: 20,
        textAlign: "center"
    },
    counter: {
        width: 104,
        height: 32,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-evenly",
        alignSelf: "flex-start",
        marginTop: 27,
    },
    price: {
        fontFamily: "SF Pro Text",
        fontSize: 15,
        fontWeight: "bold",
        marginVertical: 4
    },
    name: {
        fontFamily: "SF Pro Text",
        fontSize: 15,
    },
    info: {
        //   width:90,
        //   height:37,
        flexDirection: "column",
        flex: 2,
        alignSelf: "flex-start",
        marginVertical: 2,
        justifyContent: "space-between",
        marginHorizontal: 15
    },
    image: {
        // minWidth: 27,
        // minHeight: 80,
        //flex: 1.1,
        width: 80,
        height: 80,
        alignItems: "center",
        borderRadius: 8,
        // marginHorizontal:10,
        alignSelf: "flex-start",
        justifyContent: "center",
        backgroundColor: "#F1F3F6"
    }
})
export default OrderDetail
