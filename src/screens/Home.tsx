import { onSnapshot } from 'mobx-state-tree'
import React, { createRef, Suspense, useEffect, useRef, useState } from 'react'
import { View, Text, StyleSheet, Animated as AnimatedRN, TouchableOpacity, SafeAreaView, ScrollView, Dimensions, RefreshControl, NativeSyntheticEvent, NativeScrollEvent, ViewProps, LayoutChangeEvent, StatusBar, ViewStyle, Image, Pressable } from 'react-native'
import Animated, { Extrapolate, interpolate, interpolateColor, interpolateColors, runOnJS, runOnUI, useAnimatedStyle, useDerivedValue, useSharedValue, withSpring } from 'react-native-reanimated'
import { SwipeablePanel } from 'rn-swipeable-panel'
import Basket from '../components/basket'
// import BonusSvg from '../components/basket/BonusSvg'
// import ArrowDown from '../components/buttons/ArrowDown'
// import BackIcon from '../components/buttons/BackIcon'
// import BackIconTwo from '../components/buttons/backTwo'
// import CloseIcon from '../components/buttons/CloseIcon'
// import LikeButton from '../components/buttons/LikeButton'
import CardsSlide from '../components/CardsSlide'
// import Detail from '../components/details/Details'
import FavSlide from '../components/FavSlide'
import Products from '../components/products'
// import ProfileIconSvg from '../components/ProfileIcon'
import TypesTags from '../components/TypesTags'
import { useStores } from '../models/rootStore'
import { Colors, LoadData, checkDevice, IOClientPublic, Fonts, Shadows, clickhaptic, freeMe } from '../tools'
import Draggable, { DraggablePanelRef } from "react-native-draggable-panel";
import ProfileIconsNew from '../components/profileItems/Icon'
import { TouchableWithoutFeedback } from 'react-native-gesture-handler'
// import { BlurView } from '@react-native-community/blur'
import NextSmall from '../components/home/NextSmall'
import { AddressPanel } from '../components/Address/panel'
import DetailsNew from '../components/details/DetailsNew'
import Geolocation from '@react-native-community/geolocation'

type limTime = {
    hours:number, 
    minutes:number,
    lim_hours:number,
    lim_minutes:number,
    start_hours:number
}


interface Props {

}
const { width, height } = Dimensions.get("screen");
const wait = (timeout: number) => {
    return new Promise(resolve => setTimeout(resolve, timeout));
}
const AnimatedPressable = Animated.createAnimatedComponent(Pressable)
const Home = ({ navigation }: Props & any) => {
    const stores = useStores()
    const [refreshing, setRefreshing] = React.useState(false);

    const onRefresh = React.useCallback(() => {
        setRefreshing(true);
        let loader = new LoadData(stores);
        loader.load().finally(() => {
            setTimeout(()=>{
                setRefreshing(false)
            },1000)
        })
    }, []);
    const tagsref = useRef<any>()
    // const [panelProps, setPanelProps] = useState({
    //     onClose: () => closePanel(),
    //     onPressCloseButton: () => closePanel(),
    //     // ...or any prop you want
    // });
    // const [isPanelActive, setIsPanelActive] = useState(false);
    const [_selecteditem, setSelecteditem] = useState({} as any);

    const openPanel = (item: any) => {
        setSelecteditem(item)
        // setIsPanelActive(true);
        // panel.current?.setScroll(height)
        panel.current?.show()
    };
    const panel = useRef<DraggablePanelRef>(null)
    const closePanel = () => {
        // setIsPanelActive(false);
        // panel.current?.animatedValue
        // panel.current?.hide()
        // AnimatedRN.spring(panel.current?.animatedValue as AnimatedRN.Value, {
        //     toValue: 0,
        //     useNativeDriver: true,
        //   }).start()
        // panel.current?.animatedValue.setValue(0)
        panel.current?.hide()
    };
    const [listtags, setlistTags] = useState<any>([]);
    const getAddressfromstore = (st: any) => {
        let address = st.address
        // console.log("sss",st)
        if (address) {
            // console.log(stores.ShopsStore.getActive() , stores.AddressStore.getActive())
            if(stores.ShopsStore.getActive() || stores.AddressStore.getActive()){
                let _address = address.split(",");
                return String(_address[0] + "," + _address[1]).substring(0, 15) + ".."
            }
        }
        return "Адрес не найден";
    }
    //we are here
    const [address, setAddress] = useState(getAddressfromstore(stores.usersStore));
    const panelRefAddress = useRef<DraggablePanelRef>(null);
    const [isDelivery, setIsDelivery] = useState<boolean>(stores.AddressStore.getActive() ? stores.usersStore.delivery : false )
    const [routerstate, setRouterState] = useState<any>(0)
    const [dataSourceCords, setDataSourceCords] = React.useState<any[]>([{
        y: 0, name: "все"
    }]);
    // const {AddressStore} = useStores()
    //  console.log("ss",stores.usersStore)
    
    useEffect(() => {

        onRefresh()
        setlistTags(stores.catalogsStore.Catalogs?.map(e => e.name) || [])
        let dispose = onSnapshot(stores.usersStore, (snap) => {
            setAddress(getAddressfromstore(snap))
            setIsDelivery(snap.delivery)
            // console.log("sss",snap.delivery)
        })
        let dispose0 = onSnapshot(stores.catalogsStore, (snap) => {
            setlistTags(snap.Catalogs?.map(e => e.name) || [])
        })
        let dispatch2 = onSnapshot(stores.usersStore, (snap) => {
            setAvatar(snap.avatar)
        })
        return () => (dispose(), dispose0(), dispatch2())
    }, [])
    const [avatar, setAvatar] = useState(stores.usersStore?.avatar as any)
    useEffect(() => {
        
        checkDevice(stores.usersStore.phone, stores.usersStore.fingerPrint, () => {
            setAvatar(stores.usersStore?.avatar)
        }, () => {
            setAvatar(null) 
            stores.usersStore?.setAvatar(null)
        })

        if (navigation.state.params) {
            if (navigation.state.params.OPEN) {
                switch (navigation.state.params.OPEN) {
                    case "address":
                        panelRefAddress.current?.show()
                        break;
                    case "panel":
                        // if (Object.keys(_selecteditem).length === 0) {
                        // console.log("panel", navigation.state.params);
                        if (routerstate != navigation.state.params.STATE) {
                            stores.catalogsStore.findOneAsync({ id: Number(navigation.state.params.payload?.product_id) }).then((selfitem) => {
                                let ifcard = stores.cardsStore.cardbyprid(Number(navigation.state.params.payload?.product_id));
                                let pr = selfitem ? selfitem : ifcard ? ifcard : {};
                                return freeMe(pr)
                            })
                                .then((_itme) => {
                                    setSelecteditem(_itme)
                                    if (Object.keys(_itme).length > 0) {
                                        setTimeout(() => {
                                            panel.current?.show()
                                        }, 100)
                                    }
                                })
                                .catch((err) => {
                                    // console.log(err);
                                })
                        }
                        setRouterState(navigation.state.params.STATE)
                        // }
                        break;
                }
            }
        }
    })
   
    const progress = useSharedValue(1);
    const [_index, setIndex] = useState(0);
    const scroller = useRef<Animated.ScrollView>(null);
    // function ChangeTagsIndex(y:number):any{
    //     // 'worklet';
    //     if (y < 2) return setIndex(0)
    //      dataSourceCords.forEach((current, i) => {
    //         // let _index = listtags?.findIndex((s: any) => s == e.name);
    //         // if(y < 5) return setIndex(0)

    //         // console.log(dataSourceCords, height*.1);

    //         let _y = current.y
    //         let factor= height*.12
    //         let max = _y+factor
    //         let min = _y+factor
    //         // console.log(height*.1, y, max, min);
    //         if (max >= y && y >= min) return setIndex(i)
    //     })
    // }
    var active_shop = stores.ShopsStore.getActive()
    var active_address = stores.AddressStore.getActive()
    // console.log("Addres : ",active_address?.route)
    // console.log("Shops : ",active_shop?.street)
    const onscrollHandler = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
        //console.log(event.nativeEvent.contentOffset);
        event.preventDefault()
        let _height = Dimensions.get("screen").height;
        let { y } = event?.nativeEvent.contentOffset;
        let { height  } = event?.nativeEvent.layoutMeasurement
        // console.log(dataSourceCords);

        // console.log(y);   //5810  5211
        // console.log(y-height);
        // let f = [
        //     { "name": "все", "y": 0 }, { "name": "Pure tea", "y": 100 }
        //     , { "name": "Tea & Cream", "y": 1139.3333740234375 }, 
        //     { "name": "Tea & Fruits", "y": 2394.666748046875 }, 
        //     { "name": "Full PIMS", "y": 3333.333251953125 }, 
        //     { "name": "Milky & Tapioca", "y": 4272.33349609375 }, 
        //     { "name": "Season PIMS", "y": 5211 }]
        if(tagsref.current?.cl){
            // tagsref.current?.setCl(false)
        } else {
            // console.log(dataSourceCords.flat(1), _height, height);
            
            dataSourceCords.sort((a: any, b: any) => {
                return a.y - b.y
            }).forEach((current, i) => {
                if (y < height*.024) return setIndex(0)
                let _y = current.y
                let _position = y-_height*.81;
                let factor = 60;
                
                
                let max = _y + height
                let min = _y - factor
                // console.log(max, _position ,min, current.name);
                if (max >= _position && _position >= min) return tagsref.current?.setActivetag(i)
            })
        }
        if (y <= 0) progress.value = withSpring(1, {
            stiffness: 100,
            damping: 20
        });
        if (y > 5) progress.value = withSpring(0, {
            stiffness: 100,
            damping: 20
        });
    }
    const peogess = useSharedValue(0);
    const scale = useAnimatedStyle(() => {
        return {
            transform: [{
                scale: interpolate(peogess.value, [0, 1], [1, .9], Extrapolate.CLAMP)
            }]
        }
    })
    const setpeogess = (n: number) => {
        peogess.value = withSpring(n, {
            stiffness: 200
        })
        if (n == 1) {
            clickhaptic()
        }
    }
    const scrollto = (num: any) => {
        let _current = scroller.current as any;
        let _scroller = _current.scrollTo ? _current : _current.getNode();
        _scroller.scrollTo({
            y: num == 0 ? 0 : num < 200 ? num + height * .45 : num + height * .71,
            Animated: true,
        })
    }
    /*  const scrollEndHandle = (event:NativeSyntheticEvent<NativeScrollEvent>)=>{
        
     } */
    const tagScroll = (name: string) => {
        // let index = listtags?.findIndex((e: any) => e.trim() == name.trim())
        dataSourceCords.reverse().forEach((e: any, i) => {
            if (name?.trim() == e.name?.trim()) {
                scrollto(e.y)
                // setIndex(index)
            }
        })
    }
    const toTop = () => {
        let _current = scroller.current as any;
        let _scroller: ScrollView = _current.scrollTo ? _current : _current.getNode();
        _scroller?.scrollTo({
            y: 0
        })
    }
    const openAddress = () => {
        // console.log("ok");
        panelRefAddress.current?.show()
    }
    const checkThen = (fn: () => any) => {
        const { fingerPrint } = stores.usersStore
        if (!fingerPrint) {
            navigation.navigate("Registration")
        } else {
            IOClientPublic().emit(
                'call',
                'user.check',
                { FP: fingerPrint },
                (err: any, res: any) => {
                    // console.log(err, res);

                    if (err) {
                        navigation.navigate("Regup")
                    } else {
                        // res?.success ? console.log("res:", res): console.log("res:", res,{ phone: usersStore.phone, FP: usersStore.fingerPrint });
                        if (res?.success) {
                            fn();
                        } else {
                            navigation.navigate("Registration")
                        }
                    }
                },
            );
        }

    }

    let current_and_limit_time:limTime = {
        hours: new Date().getHours(),
        minutes: new Date().getMinutes(),
        lim_hours: 22,
        lim_minutes: 30,
        start_hours:10
    }

    // const headerref = useRef<Animated.View>(null)
    // const HeaderHeight = useSharedValue(100);r
    // const [layoutHeight, setLayoutHeight] = useState(100);
    // const onheaderLayoutChange = (event: LayoutChangeEvent) =>{
    //     let _height =  event?.nativeEvent?.layout.height
    //     setLayoutHeight(_height ? _height : 180)
    //     // HeaderHeight.value = withSpring(event.nativeEvent?.layout.height, {
    //     //     stiffness:200
    //     // })
    // }
    // const HeaderAnimatedHeight = useAnimatedStyle(()=>({
    //         marginTop: 
    // }))
    const scrollY = useSharedValue(0);
    const headerAnimation = useAnimatedStyle(() => {
        let initial = height * .45;
        let condition = height * .45;
        let snapto = 80;
        return {
            height: interpolate(scrollY.value, [0, condition], [initial, snapto], Extrapolate.CLAMP)
        }
    })
    const headerAnimationImage = useAnimatedStyle(() => {
        let initial = .9;
        let condition = height * .25;
        let snapto = 0;
        return {
            opacity: interpolate(scrollY.value, [0, condition], [initial, snapto], Extrapolate.CLAMP)
        }
    })
    const animatedColorItem = useAnimatedStyle(() => {
        let condition = height * .25;
        // console.log(scrollY.value, condition);
        const color = interpolateColor(scrollY.value, [0, condition], [Colors.white, Colors.darkBlue])
        return {
            color: color as any
        }
    })
    // const scrollhndler = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    //     scrollY.value = event.nativeEvent.contentOffset.y
    // }

    console.log(stores.catalogsStore)
    
    const { ShopsStore } = useStores()
    const [__list, setList] = useState(ShopsStore.ListShops())
    const [location, setPosition] = useState(stores.usersStore.cords.lon ? {latitude:stores.usersStore.cords.lat,longitude: stores.usersStore.cords.lon} : {} as any)
    useEffect(() => {
      // console.log(ShopsStore.ListShops());
      const dispatch = onSnapshot(ShopsStore, (snap)=>{
        setList(ShopsStore.ListShops())
      })
      function getPosition() {
        Geolocation.getCurrentPosition((info: any) => {
          setPosition(info.coords)
            if(info?.coords?.latitude){
              stores.usersStore.setCords({
                lat:String(info?.coords?.latitude) as string,
                lon:String(info?.coords?.longitude) as string 
              })
            }
        }, (err) => {
          Geolocation.requestAuthorization()
        });
      }
      getPosition()
      return ()=>dispatch()
    }, [])
    return (
        <SafeAreaView
            removeClippedSubviews
            shouldRasterizeIOS
            style={{
                backgroundColor: "#f8f9fc",
                height: height + 40,
                width: width
            }}>
            <StatusBar backgroundColor="#000" animated barStyle={"dark-content"} />
            <Animated.View style={styles.Home}>
                <Animated.ScrollView
                    onScroll={onscrollHandler}
                    // onScrollEndDrag={scrollEndHandle}
                    refreshControl={
                        <RefreshControl
                            colors={[Colors.biskyBlue]}
                            refreshing={refreshing}
                            onRefresh={onRefresh}
                        />
                    }
                    onScrollBeginDrag={()=>{
                        tagsref.current?.setCl(true)
                    }}
                    onScrollEndDrag={()=>{
                        tagsref.current?.setCl(false)
                    }}
                    style={[styles.scroll]}
                    contentContainerStyle={[styles.contentContainerStyle]}
                    automaticallyAdjustContentInsets={true}
                    contentInsetAdjustmentBehavior={"automatic"}
                    showsVerticalScrollIndicator={false}
                    // snapToInterval={height}
                    // snapToAlignment={"end"}
                    horizontal={false}
                    scrollEventThrottle={3}
                    stickyHeaderIndices={[0]}
                    ref={scroller}
                >
                    {
                        // sticky header 
                    }
                    <Animated.View style={{
                        width: Dimensions.get("screen").width,
                        alignItems: "center",
                        display: "flex",
                        flexDirection: "column",
                        position: "absolute",
                        top: 0,
                        zIndex: 1,
                        // marginTop: Dimensions.get("screen").height * .06,
                        //  justifyContent:"center",
                        backgroundColor: "#f8f9fc",
                        shadowColor: "#000",
                        shadowOffset: {
                            width: 0,
                            height: 4,
                        },
                        shadowOpacity: .04,
                        shadowRadius: 3,
                    }}>
                        {/* <BlurView
                    blurType="chromeMaterialLight"
                    style={{
                         width: Dimensions.get("screen").width,
                         alignItems: "center",
                         display: "flex",
                         flexDirection: "column",
                         position: "absolute",
                         top: 0,
                         zIndex: 1,
                         // marginTop: Dimensions.get("screen").height * .06,
                         //  justifyContent:"center",
                        //  backgroundColor: "#f8f9fcf0",
                    }}> */}

                        {
                            /**
                             * @kmo8oz : header wrapper  
                             * 
                             */
                        }
                        <View style={{
                            display: "flex",
                            flexDirection: "row",
                            alignItems: "center",
                            justifyContent: "space-between",
                            // backgroundColor:"#ccc",
                            height: 70,
                            paddingHorizontal: 16,

                        }}>
                            {/* <ProfileIconSvg
                                size={width * .15}
                                onPress={() => checkThen(() => navigation.navigate("Profile"))}
                            /> */}
                            <AnimatedPressable
                                onPressIn={() => setpeogess(1)}
                                onPressOut={() => setpeogess(0)}
                                onPress={() => checkThen(() => {
                                    navigation.navigate("Profile")
                                })}
                                style={[{
                                    flex: .3,
                                    flexDirection: "row",
                                    justifyContent: "flex-start",
                                    alignItems: "center",
                                    paddingVertical: 4,
                                    position: "relative"
                                }, scale]}>
                                <Image style={{
                                    position: "absolute",
                                    top: 5,
                                    left: 1,
                                    zIndex: 1,
                                    borderRadius: 100
                                }} source={{ uri: avatar ? avatar : stores.usersStore?.avatar as any }} width={48} height={48} >
                                </Image>
                                <ProfileIconsNew
                                    size={50}
                                    style={{
                                        // backgroundColor:"#444",
                                        flex: .3,
                                        ...Shadows.regular
                                    }}
                                />
                            </AnimatedPressable>
                            <TouchableOpacity
                                onPress={openAddress}
                                style={{
                                    flex: 1,
                                    flexDirection: "column",
                                    justifyContent: "center",
                                    alignItems: "center",
                                    // backgroundColor: "#F1F6FA",
                                    paddingHorizontal: "3%",
                                    paddingVertical: 0,
                                    // borderRadius: 50,
                                    height: "100%",
                                    shadowColor: "#F1F6FA",
                                    shadowOffset: {
                                        width: 0,
                                        height: 1,
                                    },
                                    shadowOpacity: .1,
                                    shadowRadius: 1.00,

                                    elevation: -1
                                }}>
                                <View style={{
                                    flexDirection: "row",
                                    justifyContent: "center",
                                    alignItems: "center"
                                }}>
                                    <Text allowFontScaling={false} style={{
                                        color: "#98A0A9",
                                        fontFamily: Fonts.regular,
                                        fontSize: 13,
                                        fontWeight: "500"
                                    }}>{    current_and_limit_time.hours < current_and_limit_time.lim_hours
                                        || (current_and_limit_time.hours == current_and_limit_time.lim_hours 
                                               && current_and_limit_time.minutes < current_and_limit_time.lim_minutes) 
                                        || current_and_limit_time.hours >= current_and_limit_time.start_hours ?
                                                stores.usersStore.delivery ? "Доставка" : "С собой" : "С собой"
                                        }</Text>
                                    <NextSmall style={{
                                        marginHorizontal: 2
                                    }} />
                                </View>
                                <Text allowFontScaling={false} style={styles.adresse}>
                                    {      current_and_limit_time.hours < current_and_limit_time.lim_hours
                                             || (current_and_limit_time.hours == current_and_limit_time.lim_hours 
                                                    && current_and_limit_time.minutes < current_and_limit_time.lim_minutes) 
                                             || current_and_limit_time.hours >= current_and_limit_time.start_hours   ? 
                                            stores.usersStore.delivery ? 
                                                active_address?.route ? 
                                                active_address?.route.slice(0,14)+"..." 
                                                    :"Не указано" 
                                                : active_shop?.location

                                            :   active_shop?.location

                                    }
                                </Text>
                                {/* <ArrowDown /> */}
                            </TouchableOpacity>
                            {/* <BonusSvg
                                bonus={100}
                                size={width * .1} onTouchEnd={()=>checkThen(()=>navigation.navigate("Bonus"))} /> */}
                            <View style={{
                                flex: .3,
                                flexDirection: "row",
                                justifyContent: "flex-end",
                                alignItems: "center",
                                opacity: 0
                            }}>
                                <TouchableWithoutFeedback style={{
                                    ...Shadows.textRegular,
                                }}>
                                    <Text  style={{
                                        backgroundColor: "#CB96ED",
                                        color: "#fff",
                                        fontFamily: Fonts.regular,
                                        fontWeight: "600",
                                        paddingHorizontal: 10,
                                        paddingVertical: 5,
                                        textAlign: "center",
                                        textAlignVertical: "center",
                                        borderRadius: 13,
                                        overflow: "hidden",

                                    }}>
                                        {9999}
                                    </Text>
                                </TouchableWithoutFeedback>
                            </View>
                        </View>
                        {/* <Suspense fallback={null}> */}
                        <FavSlide openPanel={openPanel} navigation={navigation} progress={progress} />
                        {/* </Suspense> */}
                        <TypesTags ref={tagsref} scrollToTop={toTop} index={_index} scrollto={tagScroll} />

                        {/* </BlurView> */}
                    </Animated.View>
                    {/* <Suspense fallback={null}> */}
                     <CardsSlide openPanel={openPanel} />
                    {/* </Suspense> */}
                    <Products openPanel={openPanel} setDataLayout={setDataSourceCords} navigation={navigation} />
                </Animated.ScrollView>
                {/* </SafeAreaView> */}
                {/* <SwipeablePanel
                    smallPanelHeight={height}
                    style={{
                        backgroundColor: Colors.transparent,
                        shadowColor: "#ffffff00",
                        shadowOffset: {
                            width: 0,
                            height: 0
                        },
                        elevation: 0,
                        paddingTop: 50,
                    } as ViewStyle}
                    closeOnTouchOutside={true}
                    // onlyLarge
                    // openLarge
                    Header={(
                        <Animated.View style={[{
                            width: "100%",
                            position: "absolute",
                            top: 10,
                            // zIndex:1,
                            backgroundColor: "#F1F6FA",
                            borderTopLeftRadius: 20,
                            borderTopRightRadius: 20,
                        }, headerAnimation]}>
                            <Animated.Image source={{ uri: _selecteditem?.uri || _selecteditem?.img }}
                                style={[{
                                    width: width,
                                    flex: 1,
                                    borderTopLeftRadius: 20,
                                    borderTopRightRadius: 20,
                                }, headerAnimationImage]} />

                            <View style={{
                                height: 200,
                                // width:"100%",
                                position: "absolute",
                                top: 15,
                                right: 10,
                                zIndex: 999
                            }}>
                                <LikeButton _item={_selecteditem} />
                            </View>
                            <Animated.Text style={[{
                                position: "absolute",
                                top: 10,
                                alignSelf: "center",
                                fontFamily: Fonts.regular,
                                fontSize: 30,
                                // shadowColor: "#000",
                                // shadowOffset: {
                                //     width: 0,
                                //     height: 1,
                                // },
                                // shadowOpacity: 0.18,
                                // shadowRadius: 1.00,

                                // elevation: 1,
                            }, animatedColorItem]}>
                                {_selecteditem.name}
                            </Animated.Text>
                            <TouchableOpacity style={{
                                height: 200,
                                // width:"100%",
                                position: "absolute",
                                top: 10,
                                left: 15,
                                zIndex: 999
                            }}>
                                <CloseIcon size={50} onPress={closePanel} />
                            </TouchableOpacity>
                        </Animated.View>
                    )}
                    showHeader={true}
                    // showCloseButton
                    closeIconStyle={{
                        backgroundColor: '#000',
                    }}
                    // allowTouchOutside
                    // closeRootStyle={{
                    //     position:"absolute",
                    //     backgroundColor: '#fff',
                    //     left:10,
                    //     top:35,
                    // }}
                    fullWidth
                    scrollViewProps={{
                        // stickyHeaderHiddenOnScroll:true,
                        // stickyHeaderIndices:[1],
                        bounces: false,
                        scrollEventThrottle: 16,
                        contentInsetAdjustmentBehavior: "automatic",
                        // overScrollMode:"never",
                        onScroll: scrollhndler,
                        disableScrollViewPanResponder: true,
                        style: {
                            borderTopLeftRadius: 20,
                            borderTopRightRadius: 20,
                        },
                        nestedScrollEnabled: true,
                        contentContainerStyle: {
                            position: "absolute",
                            // top:0,
                            borderTopLeftRadius: 20,
                            borderTopRightRadius: 20,
                            // zIndex:1,
                        },
                        // scrollEnabled:false,
                        showsVerticalScrollIndicator: false
                    }} {...panelProps}
                    isActive={isPanelActive}
                    barStyle={{
                        height: 5,
                        width: width * .5
                    }} >
                    <Detail navigation={navigation} scrollY={scrollY} params={_selecteditem} />
                </SwipeablePanel> */}
                <Draggable
                    initialHeight={height * .9}
                    borderRadius={24}
                    ref={panel}
                // overlayBackgroundColor={"#000"}
                // overlayOpacity={.1}
                >
                    {/* <Detail refpanel={panel} navigation={navigation} scrollY={scrollY} params={_selecteditem} /> */}
                    {_selecteditem && typeof _selecteditem == "object" && Object.keys(_selecteditem).length > 0 && <DetailsNew closePanel={closePanel} refpanel={panel} navigation={navigation} scrollY={scrollY} params={_selecteditem} />}
                </Draggable>
                <Draggable
                    // expandable
                    initialHeight={height * .9}
                    borderRadius={24}
                    ref={panelRefAddress}>
                    <AddressPanel nav={navigation} dragRef={panelRefAddress} />
                </Draggable>
                <Basket style={{
                    zIndex: 99
                }} nav={navigation} />
            </Animated.View>
        </SafeAreaView>
    )
}
const styles = StyleSheet.create({
    scroll: {
        height: Dimensions.get("screen").height,
        paddingBottom: 180
    },
    contentContainerStyle: {
        // flex: 1,
        alignItems: "center",
        //   justifyContent:"center",
        paddingBottom: height * .1
    },
    safe: {
        flex: 1,
        // justifyContent:"center",
        alignItems: "center"
    },
    Home: {
        flex: 1,
        //justifyContent:"center",
        alignItems: "center",
    },
    adresse: {
        fontFamily: "SF Pro Display",
        // fontWeight: "",
        fontSize: 17,
        fontWeight: "700",
        textAlignVertical: "center",
        textAlign: "center",
        alignSelf: "center",
        maxWidth: width * .7,
        height: "auto"
    }
})
export default Home
