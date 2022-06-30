import React, { Suspense, useEffect, useRef, useState } from 'react'
import { View, Text, StyleSheet, Dimensions, TouchableOpacity, Alert, TouchableNativeFeedback, RefreshControl, ActivityIndicator, NativeSyntheticEvent, TextInputChangeEventData, Keyboard, InteractionManager, KeyboardAvoidingView, Vibration } from 'react-native'
import { AddressType } from '../models/Address/Address'
import MapView, { Region } from 'react-native-maps'
import LocationIcon2 from '../components/maps/LocationIcon'
import MarkerIcon, { Sizes, typesIcons } from '../components/maps/MarkerIcon'
import { useStores } from '../models/rootStore'
import { clickhaptic, Colors, Fonts, togglehaptic } from '../tools'
import Geolocation from "@react-native-community/geolocation";
import Animated, { Extrapolate, interpolate, useAnimatedStyle, useSharedValue,withSpring } from 'react-native-reanimated'
import { TextInput, TouchableWithoutFeedback } from 'react-native-gesture-handler'
import Geocoder, { GeocoderOptions } from '@timwangdev/react-native-geocoder';
import { MapMarkerIcon } from '../components/basket'
import CloseIcon from '../components/buttons/CloseIcon'
import Svg, { Path } from 'react-native-svg'

interface Props {
    navigation: any
}
function sleep(s: number) {
    return new Promise(resolve => setTimeout(resolve, s * 1000));
}
const { width, height } = Dimensions.get("screen");

type ShortAddresType = {
    
        id: string | null,
        city: string | null,
        route: string | null,
        corpos: string | null,
        home:string | null,
        homephone:string | null,
        coords:string | null,
        status:boolean | null,
        coordsLon:string | null,
        coordsLat:string | null
}


const Map2 = ({ navigation }: Props) => {

    const progress = useSharedValue(0.5)
    const progress1 = useSharedValue(1)
    const [address, setAddress] = useState("")
    const stores = useStores()
    let progress0 = useSharedValue(0)
    const [Position, setPosition] = useState<Region>({
        latitude: 55.7558,
        longitude: 37.6172,
        latitudeDelta: 0.0922,
        longitudeDelta: 0.0421,
    })

    const [Position0, setPosition0] = useState<Region>({
        latitude: 55.7558,
        longitude: 37.6172,
        latitudeDelta: 0.0922,
        longitudeDelta: 0.0421,
    })
    let ref = useRef<MapView>(null)
    function getPosition() {
        Geolocation.getCurrentPosition((info: any) => {
            if (info?.coords) {
                setPosition(info.coords)
                ref.current?.animateToRegion({
                    latitude: info.coords.latitude,
                    longitude: info.coords.longitude,
                    latitudeDelta: 0.0922,
                    longitudeDelta: 0.0421,
                })
            }
        }, (err) => {
            
            if (err) Alert.prompt("уведомление", "Нужна географическая позиция, чтобы определить наилучшую доставку для вас",
                [{
                    text: "разрешите",
                    onPress: () => {
                        Geolocation.requestAuthorization()
                    }
                }]
            )
        });
    }
    console.log(navigation)
     
    const [shortAddress, setShortAddress]=useState<ShortAddresType | undefined>();
    const [sFlat, setSFlat] = useState<string>()
    const [sFloor, setSFloor] = useState<string>()
    const [sFrontDoor, setSFrontDoor] = useState<string>()
    const [sItercom, setSItercom] = useState<string>()

    const [refreshing, setRefreshing] = useState(false)
    const [showAllAddress, setShowAllAddress] = useState(false)
    const setProgress0 = (n: number) => {
        progress0.value = withSpring(n, {
            stiffness: 200
        });
        stores.usersStore.setAddress(address);
        clickhaptic()
        navigation.navigate("Home");
    }
    useEffect(() => {
        let ref: NodeJS.Timeout;
        setRefreshing(true)
        ref = setTimeout(() => {
            Geocoder.geocodePosition({
                lat: Position.latitude,
                lng: Position.longitude
            }, {
                locale: 'ru',
                maxResults: 1,
            } as GeocoderOptions).then((geos)=>{
                setShortAddress({
                    id: (String(geos[0].position.lng)+geos[0]?.streetNumber).split(" ").join(""),
                    city: geos[0].adminArea,
                    route: geos[0]?.formattedAddress,
                    corpos: geos[0]?.streetName ? geos[0]?.streetName : "Не указано",
                    home:geos[0]?.streetNumber ? geos[0]?.streetNumber : " ",
                    homephone: "string",
                    coords:geos[0].position.lat + "," + geos[0].position.lng,
                    status:true,
                    coordsLon:String(geos[0].position.lng),
                    coordsLat:String(geos[0].position.lat)
                })
                setAddress(geos[0]?.formattedAddress)
                setRefreshing(false)
            }).catch(()=>{
                setAddress("не найдено")
                setRefreshing(false)
            })
        }, 500)
        return () => clearTimeout(ref)
    }, [Position])
    const scale = useAnimatedStyle(() => {
        return {
            transform: [{
                scale: interpolate(progress1.value, [0, 1], [1, .98], Extrapolate.CLAMP)
            }]
        }
    })
    const progress11 = useSharedValue(0);
    const scale0 = useAnimatedStyle(() => {
        return {
            transform: [{
                scale: interpolate(progress11.value, [0, 0.5, 1], [0, 1, .98], Extrapolate.CLAMP)
            }]
        }
    })
    const progress01 = useSharedValue(0);
    const zoom = useAnimatedStyle(() => {
        return {
            opacity: interpolate(progress1.value, [1, 0], [0, 1], Extrapolate.CLAMP),
            height: interpolate(progress1.value, [1, 0], [0, 55], Extrapolate.CLAMP)
        }
    })
    const scrollzoom = useAnimatedStyle(() => {
        let max = height * .06;
        return {
            opacity: interpolate(progress1.value, [1, 0], [0, 1], Extrapolate.CLAMP),
            height: interpolate(progress1.value, [1, 0], [0, max], Extrapolate.CLAMP)
        }
    })
    const setProgress = (n: number) => {
        progress1.value = withSpring(n, {
            stiffness: 300
        })
    }
    const setProgress11 = (n: number) => {
        progress11.value = withSpring(n, {
            stiffness: 300
        })
    }
    const [ListAddressSearch, setListAddressSearch] = useState<any[]>([]);
    let waiter : NodeJS.Timeout;
    const searchLocation = (ev: NativeSyntheticEvent<TextInputChangeEventData>) => {
        let txt = ev.nativeEvent?.text;
        if(txt){
            // Geocoder.
            // let res = fetch("https://names.s1-pimstea.ru/ru/q/"+txt+".js").then((r)=>{
            //     return r.json()
            // }).then((json)=>{
            //     console.log(json.results.map((s:any)=>s.display_name));
            // })
          if(waiter) clearTimeout(waiter)
            waiter  = setTimeout(()=>{
                Geocoder.geocodeAddress(txt, {
                    locale: 'ru',
                    apiKey:"AIzaSyC3ieKYt08WsPnUfycfIMILj8g-MoeKPjM",
                    fallbackToGoogle:true,
                    maxResults:5,
                    regionIos:{
                      center:{
                          lat:55.755483317452764, lng:37.61999391238983
                      },
                      radius:25
                    }
                } as GeocoderOptions).then((geos)=>{
                    // console.log("ss: ",geos)
                    setListAddressSearch(geos)
                }).catch((err)=>{
                    setListAddressSearch([])
                })
            },500)
            
        }
    }
    const progress9 = useSharedValue(0);
    const initiallayoutY = useSharedValue(0);


    const [Active,setActive] = useState<boolean>(false)
    const [Active2,setActive2] = useState<boolean>(false)
    const searchInput = useRef<any>(null)
    const searchInput2 = useRef<any>(null)
    const setprogress01 = (n: number) => {
        progress1.value = withSpring(n, {
            stiffness: 300
        })
    }
    // console.log(ListAddressSearch)
    return (
        <View style={{ flex: 1 }} 

        >
            <View style={{width:"120%", height:150, position:"absolute",top:-50,left:0,zIndex:999,backgroundColor:"#fff"}}></View>
            
            <Animated.View style={[styles.addressbtn, scale]} 
            // onTouchStart={() => setProgress(1)}
            //     onTouchEnd={() => {
            //         setProgress(0)
            //         clickhaptic()
            //         setprogress01(!showAllAddress ? 0 : 1)
            //         if (!showAllAddress) {
            //             InteractionManager.runAfterInteractions(() => {
            //                 searchInput.current.focus()
            //             });
            //             setListAddressSearch([])
            //         } else {
            //             Keyboard.dismiss()
            //         }
            //         setShowAllAddress(!showAllAddress)
            //     }}
                >
                <TouchableOpacity
                    style={{
                    //    paddingLeft:'7.5%',
                       paddingRight:'5%',
                        // backgroundColor:"red",
                        // left: "0%",
                        // width:"15%",
                        // elevation: 0
                        zIndex: 9999
                    }}
                    onPress={() => navigation.goBack()} >
                     <Svg
                        width="24"
                        height="25"
                        fill="none"
                        viewBox="0 0 24 25"
                        >
                        <Path
                            fill="#13202F"
                            fillRule="evenodd"
                            d="M16.066 9.495a.75.75 0 00-1.06-1.061L12 11.439 8.995 8.434a.75.75 0 00-1.061 1.06l3.005 3.006-3.005 3.005a.75.75 0 001.06 1.06L12 13.562l3.005 3.005a.75.75 0 001.06-1.06L13.06 12.5l3.006-3.005z"
                            clipRule="evenodd"
                        ></Path>
                        </Svg>        
                              </TouchableOpacity>
                {refreshing ? <ActivityIndicator  style={styles.indicator} /> : <TouchableOpacity
                    style={{
                        width:"70%",
                        alignContent:"center",
                        // backgroundColor:"green"
                        
                    }}
                     onPressIn = {()=>{
                        clickhaptic()
                        setProgress(1)
                        setActive2(true)
                        setActive(false)
                    }}
                    // onTouchStart={() => }
                    onPressOut={() => {
                        setProgress(0)
                        clickhaptic()
                        setprogress01(!showAllAddress ? 0 : 1)
                        if (!showAllAddress) {
                            InteractionManager.runAfterInteractions(() => {
                                searchInput.current.focus()
                            });
                            setListAddressSearch([])
                        } else {
                            Keyboard.dismiss()
                            setActive2(false)
                        }
                        setShowAllAddress(!showAllAddress)
                    }}
                ><Text allowFontScaling={false} style={styles.addresstxt}>
                    {
                        address ? 
                                showAllAddress ?  
                                     shortAddress?.corpos ? shortAddress?.corpos.slice(0, 15) + "..."+","+shortAddress?.home : "Не указано"
                                    : 
                                    shortAddress?.corpos ? shortAddress?.corpos.slice(0, 15) + "..."+","+shortAddress?.home : "Не указано"
                                :
                                 "не найдено"
                       }
                </Text></TouchableOpacity>}
                <TouchableOpacity
                    onPressIn = {()=>{
                        clickhaptic()
                        setProgress(1)
                        setActive2(true)
                        setActive(false)
                    }}
                    // onTouchStart={() => }
                    onPressOut={() => {
                        setProgress(0)
                        clickhaptic()
                        setprogress01(!showAllAddress ? 0 : 1)
                        if (!showAllAddress) {
                            InteractionManager.runAfterInteractions(() => {
                                searchInput.current.focus()
                            });
                            setListAddressSearch([])
                        } else {
                            Keyboard.dismiss()
                            setActive2(false)
                        }
                        setShowAllAddress(!showAllAddress)
                    }}
                    style={{
                        // backgroundColor:"red",
                        // paddingRight:'7.5%',
                        paddingLeft:'5%',
                        // paddingRight:25,
                        // width:"15%",
                        // flex:1,
                        // width: 40,
                        // height:40,
                        // backgroundColor:"black",
                        // justifyContent:'flex-end'
                        
                        
                    }}
                    
                >
                    <Svg
                    width="25"
                    height="25"
                    fill="none"
                    viewBox="0 0 25 25"
                  >
                    <Path
                      fill="#13202F"
                      fillRule="evenodd"
                      d="M11.137 16.074a4.437 4.437 0 100-8.874 4.437 4.437 0 000 8.874zm0 1.7a6.137 6.137 0 100-12.274 6.137 6.137 0 000 12.274z"
                      clipRule="evenodd"
                    ></Path>
                    <Path
                      fill="#13202F"
                      fillRule="evenodd"
                      d="M14.92 15.42a.85.85 0 000 1.202l2.48 2.48a.85.85 0 101.201-1.203l-2.48-2.48a.85.85 0 00-1.202 0z"
                      clipRule="evenodd"
                    ></Path>
                  </Svg>
                    {/* save */}
                </TouchableOpacity>
                {/* <Animated.View
                    onResponderTerminationRequest={(v: any) => false}
                    style={[
                        styles.zoomed,
                        zoom,{
                            position:"relative",
                            // left:-width+10,
                            // top:20
                        }
                    ]}>
                    <TextInput
                        keyboardType="web-search"
                        autoComplete="street-address"
                        clearTextOnFocus={true}
                        ref={searchInput} onChange={searchLocation} style={styles.searchinput} />
                </Animated.View> */}
                {/* <Animated.ScrollView contentContainerStyle={styles.scrollSearchs}
                    style={[styles.scrollsearch, scrollzoom]}>
                    {
                        ListAddressSearch.map((r: any, i) => (
                            <Animated.View key={i} onLayout={() => setProgress11(0.5)} onTouchEnd={() => {
                                setProgress11(1);
                                ref.current?.animateToRegion({
                                    longitude:r.position.lng,
                                    latitude:r.position.lat,
                                    latitudeDelta: 0.0022,
                                    longitudeDelta: 0.0021,
                                })
                            }} onTouchStart={() => setProgress11(1)} style={[styles.searchresult, scale0]}>
                                <Text  allowFontScaling={false} style={styles.searchresulttxt}>
                                    {r.formattedAddress}
                                </Text>
                            </Animated.View>
                        ))
                    }
                </Animated.ScrollView> */}
            </Animated.View>
            <View style={{
                
                    position:"absolute",
                    zIndex:999999999999999,
                    // left:-width+10,
                    top:100
                
            }}>
            <Animated.View
                    onResponderTerminationRequest={(v: any) => false}
                    style={[
                        styles.zoomed,
                        zoom
                    ]}>
                    <TextInput
                        keyboardType="web-search"
                        autoComplete="street-address"
                        clearTextOnFocus={true}
                        ref={searchInput} onChange={searchLocation}  style={styles.searchinput} 
                        placeholder={"Введите адрес"} placeholderTextColor={"#98A0A9"}/>
                        
                </Animated.View>
                <Animated.ScrollView contentContainerStyle={styles.scrollSearchs}
                    style={[styles.scrollsearch, scrollzoom]}>
                    {
                        ListAddressSearch.map((r: any, i) => (
                            <Animated.View key={i} onLayout={() => setProgress11(0.5)} onTouchEnd={() => {
                                setProgress11(1);
                                ref.current?.animateToRegion({
                                    longitude:r.position.lng,
                                    latitude:r.position.lat,
                                    latitudeDelta: 0.0022,
                                    longitudeDelta: 0.0021,
                                })
                                setprogress01(1)
                                setActive2(false)
                            }} onTouchStart={() => setProgress11(1)} style={[styles.searchresult, scale0]}>
                                <Text  allowFontScaling={false} style={styles.searchresulttxt}>
                                    {r.formattedAddress}
                                </Text>
                            </Animated.View>
                        ))
                    }
                </Animated.ScrollView>
            </View>
            <Suspense fallback={null}>
            
            </Suspense>
            <Suspense fallback={null}>
            <View
                            style={{
                                position:"relative",
                                top:height*.39,
                                left:"46.3%",
                                width:0,
                                zIndex:200
                                
                            }}
                        >
                            <MapMarkerIcon />
                        </View>
            </Suspense>
            <Suspense fallback={null}>
            <MapView
                userInterfaceStyle="light"
                showsUserLocation = {true}
                onTouchStart={() => {
                    Keyboard.dismiss()
                    setListAddressSearch([])

                    setprogress01(1)
                    progress.value = withSpring(1, {
                        mass: 1
                    })
                    setShowAllAddress(false)
                    setListAddressSearch([])
                    setActive(false)
                }}
                onRegionChangeComplete={(region) => {
                    setShowAllAddress(false)

                    Keyboard.dismiss()
                    setPosition0(region)
                    progress.value = withSpring(0)
                }}
                ref={ref}
                zoomControlEnabled={true}
                userLocationCalloutEnabled={true}
                zoomEnabled={true}
                scrollEnabled={true}
                initialRegion={{
                    latitude: 55.7558,
                    longitude: 37.6172,
                    latitudeDelta: 0.0922,
                    longitudeDelta: 0.0421,
                }}
                pitchEnabled={true}
                customMapStyle={mapCustomStyle}
                showsCompass={true}
                showsMyLocationButton={true}
                style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    height: Dimensions.get("window").height
                }}
                onRegionChange={(r: Region) => setPosition(r)}
            >

              <Suspense fallback={null}>
                  <React.Fragment>
                {
                    LOCATIONS.map((p, i) => <MarkerIcon key={i}
                        color={p.color}
                        size={p.size}
                        cords={{
                            latitude: Number(p.position.split(',')[0].replace(/ /g, '')),
                            longitude: Number(p.position.split(',')[1].replace(/ /g, ''))
                        }} />)
                }
                </React.Fragment>
                </Suspense>

            </MapView>
            </Suspense>
            {
                !Active ? <TouchableOpacity
                onPress={() => {
                    Keyboard.dismiss()
                    // console.log(Active2)
                    if(!Active2){
                        setActive(true) 

                    }else{
                        if(ListAddressSearch.length == 0){
                            setActive2(false)
                            setActive(true)
                            setprogress01(1)

                            // setShowAllAddress(false)
                            // setprogress01(0)
                        }
                        else
                        ListAddressSearch.map((r: any, i) => {

                            setProgress11(1)
                            ref.current?.animateToRegion({
                                longitude:r.position.lng,
                                latitude:r.position.lat,
                                latitudeDelta: 0.0022,
                                longitudeDelta: 0.0021,
                            })

                            setprogress01(1)
                            setActive2(false)


                        })
                    }

                }}
                onPressIn={(_) => {
                    progress9.value = withSpring(1, {
                        stiffness: 300
                    })
                    
                    togglehaptic()
                }}
                onPressOut={(_) => {
                    progress9.value = withSpring(0, {
                        stiffness: 300
                    })
                }}
                style={{
                    position: "absolute",
                    top:height- height*.1,
                    width: "91.46%",
                    alignSelf: "center",
                    justifyContent: "center",
                    alignContent: "center",
                    height:height*.06,
                    borderRadius: 38,
                    backgroundColor: Colors.biskyBlue,
                    zIndex: 9999
                }}
            >
                <Text allowFontScaling={false} style={{
                    fontFamily: Fonts.regular,
                    fontSize: 17,
                    fontWeight: "800",
                    color: "#fff",
                    textAlign: "center",

                }}>
                    Выбрать
                </Text>
            </TouchableOpacity>:  <KeyboardAvoidingView
                        behavior='position'
                        style={{
                            position:"absolute",
                            bottom: 0,
                            right: 0,
                            width: width,
                            height:405,
                            zIndex: 399,
                            backgroundColor: "#fff"
                        }} 
                       ><Animated.View
                style={{
                    // position:"absolute",
                    // bottom: height-height*.45,
                    // right: 0,
                    // width: width,
                    height:405,
                    zIndex: 399,
                    backgroundColor: "#fff"
                }} 
            >
                       
                       <TouchableWithoutFeedback 
                            onPress={Keyboard.dismiss}
                        >
                        <Animated.View
                            onLayout={(ev) => {
                                ev.preventDefault()
                                initiallayoutY.value = ev.nativeEvent.layout.y
                                searchInput2.current.focus()

                            }}
                            style={[{
                                flexGrow: 1,
                                width: width,
                                height:"100%",
                                paddingHorizontal: 16,
                                borderTopLeftRadius: 24,
                                borderTopRightRadius: 24,
                                paddingVertical: 10
                            }]}>
                            <View style={styles.address_panel1}  >
                                <View style={{ justifyContent: "center", paddingLeft: 5 }}>
                                    <Animated.View style={{ display:"flex", flexDirection:"row"}}
                                        // onTouchStart={() => setProgress(1)}
                                        // onTouchEnd={() => {
                                        //     setProgress(0)
                                        //     clickhaptic()
                                        //     setprogress01(!showAllAddress ? 0 : 1)
                                        //     if (!showAllAddress) {
                                        //         InteractionManager.runAfterInteractions(() => {
                                        //             searchInput.current.focus()
                                        //         });
                                        //         setListAddressSearch([])
                                        //     } else {
                                        //         Keyboard.dismiss()
                                        //     }
                                        //     setShowAllAddress(!showAllAddress)
                                        // }}
                                    >
                                        <Text
                                            style={styles.addres_panel_title}
                                            >
                                                { shortAddress?.corpos ? shortAddress?.corpos.slice(0,25)+ shortAddress.corpos != "Не указано" ? shortAddress?.corpos.slice(0,25)+"..."+shortAddress?.home : "" : "Не указано"}
                                        </Text>
                                    </Animated.View>
                                    <Text allowFontScaling={false} style={styles.addres_panel_text}>
                                        {shortAddress?.city ? shortAddress.city : "Не указано"}
                                    </Text>
                                </View>
                            </View>
                            <View style={styles.address_panel} >
                                <View style={styles.box1}>
                                    <Text style={styles.addres_panel_text}>
                                        Подъезд
                                    </Text>
                                    <TextInput
                                        ref={searchInput2}
                                        style={{
                                            fontWeight: "700",
                                            fontSize: Dimensions.get("window").height * 0.02,
                                            color: "#000"

                                        }}
                                        returnKeyType="done"
                                        placeholderTextColor={"#98A0A9"}
                                        onChangeText={(d) => {
                                            setSFrontDoor(d)
                                        }}
                                        onEndEditing ={(d)=>{
                                            if(d.nativeEvent.text != "")
                                            setSFrontDoor(d.nativeEvent.text)
                                        }}
                                         placeholder={"Не указано"} 
                                        />
                                </View>
                                <View style={{ justifyContent: "center", }}>
                                    <Text allowFontScaling={false} style={styles.addres_panel_text}>
                                        Код домофона
                                    </Text>
                                    <TextInput
                                        style={{
                                            fontWeight: "700",
                                            fontSize: Dimensions.get("window").height * 0.02,
                                            color: "#000"
                                        }}
                                        returnKeyType="done"
                                        placeholderTextColor={"#98A0A9"}
                                        onChangeText={(d) => {
                                            setSItercom(d)
                                        }}
                                        onEndEditing = {(d)=>{
                                            if(d.nativeEvent.text != "")
                                                setSItercom(d.nativeEvent.text)
                                        }}

                                            placeholder={"Не указано"}
                                         />
                                </View>
                            </View>
                            <View style={styles.address_panel2} >
                                <View style={styles.box1}>
                                    <Text allowFontScaling={false} style={styles.addres_panel_text}>
                                        Кв/офис
                                    </Text>
                                    <TextInput
                                        style={{
                                            fontWeight: "700",
                                            fontSize: Dimensions.get("window").height * 0.02,
                                            color: "#000"
                                        }}
                                        returnKeyType="done"
                                        placeholderTextColor={"#98A0A9"}
                                        onChangeText = {(d) => {
                                            setSFlat(d)
                                        }}
                                        onEndEditing={(d) => {
                                            if(d.nativeEvent.text != "")
                                                setSFlat(d.nativeEvent.text)
                                        }}
                                            placeholder={"Не указано"} 
                                        />
                                </View>
                                <View style={{ justifyContent: "center" }} >
                                    <Text allowFontScaling={false} style={styles.addres_panel_text}>
                                        Этаж
                                    </Text>
                                    <TextInput
                                        style={{
                                            fontWeight: "700",
                                            fontSize: Dimensions.get("window").height * 0.02,
                                            color: "#000"
                                        }}
                                        returnKeyType="done"
                                        placeholderTextColor={"#98A0A9"}
                                       onChangeText = {(d)=>{
                                           setSFloor(d)
                                       }}
                                        onEndEditing={(d) => {
                                            if(d.nativeEvent.text != "")
                                                setSFloor(d.nativeEvent.text)
                                        }}

                                             placeholder={"Не указано"} 
                                        />
                                </View>
                            </View>                           
                        </Animated.View>
                        </TouchableWithoutFeedback>
                        
                            
                        <TouchableOpacity
                                onPress={() => {
                                    if(!shortAddress?.home)
                                    {
                                        Vibration.vibrate()
                                        Alert.alert("Уточните ваш адрес")
                                    }
                                    else if (!sFloor )
                                        {
                                            Vibration.vibrate()
                                            Alert.alert("Этаж не указан")
                                        }
                                       else if (!sFlat) {
                                            {
                                                Vibration.vibrate()
                                                Alert.alert("Кв/Офис не указан")
                                            }
                                    }
                                    else {

                                            
                                            let active_address = stores.AddressStore.getActive()
                                            // console.log("active",active_address)
                                           
                                            

                                            stores.AddressStore.addAddress({
                                                id: shortAddress?.id ? shortAddress?.id : "Не указано" ,
                                                city: shortAddress?.city  ? shortAddress?.city : "Не указано" ,
                                                route: shortAddress?.route ? shortAddress?.route :  "Не указано" ,
                                                corpos: shortAddress?.route ? shortAddress?.route : "Не указано",
                                                home: shortAddress?.home ? shortAddress?.home : "Не указано" ,
                                                homephone: shortAddress?.homephone ? shortAddress?.homephone : "Не указано",
                                                appartement: sFlat,
                                                coords: shortAddress?.coords ? shortAddress?.coords : "Не указано",
                                                coordsLon: shortAddress?.coordsLon ?  shortAddress?.coordsLon : "Не указано",
                                                coordsLat: shortAddress?.coordsLat ? shortAddress?.coordsLat : "Не указано",
                                                etage: sFloor,
                                                status:true,
                                                front_door: sFrontDoor ? sFrontDoor : "Не указано" ,
                                                tercom_code: sItercom ? sItercom : "Не указано"
                                            })
                                           
                                                stores.AddressStore.changeStatus( shortAddress?.id , shortAddress?.status)
                                                navigation.navigate("Home", {
                                                    OPEN: "panel"
                                                })
                                            
                                    }
                                }}
                                onPressIn={(_) => {
                                    progress9.value = withSpring(1, {
                                        stiffness: 300
                                    })
                                    
                                    togglehaptic()
                                }}
                                onPressOut={(_) => {
                                    progress9.value = withSpring(0, {
                                        stiffness: 300
                                    })
                                }}
                                style={{
                                    marginTop: "-20.7%",
                                    position: "relative",
                                    width: "91.46%",
                                    alignSelf: "center",
                                    justifyContent: "center",
                                    alignContent: "center",
                                    height:height*.06,
                                    borderRadius: 38,
                                    backgroundColor: Colors.biskyBlue,
                                    zIndex: 99
                                }}
                            >
                                <Text allowFontScaling={false} style={{
                                    fontFamily: Fonts.regular,
                                    fontSize: 17,
                                    fontWeight: "800",
                                    color: "#fff",
                                    textAlign: "center",

                                }}>
                                    Готово
                                </Text>
                            </TouchableOpacity>
                    
            </Animated.View> 
            </KeyboardAvoidingView>
            }
            <TouchableOpacity
                style={{
                    position: "absolute",
                    top: height*.8,
                    right: 20,
                    elevation: 20,
                    zIndex: 299,
                    backgroundColor: "#fff",
                    width: 50,
                    height: 50,
                    justifyContent: "center",
                    alignItems: "center",
                    shadowColor: "#000",
                    shadowOffset: {
                        width: 0,
                        height: 0,
                    },
                    shadowOpacity: 0.2,
                    shadowRadius: 20.00,
                    borderRadius: 25,

                }}
                onPress={getPosition} >
               <Svg
                width="42"
                height="42"
                fill="none"
                viewBox="0 0 42 42"
                >
                <Path
                    fill="#13202F"
                    d="M21.957 11.25a1.41 1.41 0 00-1.238-.75 1.357 1.357 0 00-1.244.74l-.192.38a98.89 98.89 0 00-6.982 17.987c-.185.663.164 1.215.58 1.48a1.37 1.37 0 001.507-.01l5.402-3.613c.67-.448 1.62-.442 2.321.036l5.515 3.755a1.372 1.372 0 001.505.039c.431-.268.76-.831.558-1.49a104.792 104.792 0 00-7.53-18.17l-.202-.385z"
                ></Path>
                </Svg>
            </TouchableOpacity>
        </View >
    )
}
const styles = StyleSheet.create({
    box1: {
        width: "50%",
        justifyContent: "center",
        paddingLeft: 5
    },
    addres_panel_title: {
        width: "100%",
        fontFamily: Fonts.regular,
        fontSize: Dimensions.get("window").height * 0.02,
        fontWeight: "700",
        color: "#000",

    },
    addres_panel_text: {
        width: "100%",
        fontFamily: Fonts.regular,
        fontSize: Dimensions.get("window").height * 0.013,
        fontWeight: "500",
        color: "#98A0A9",
    },
    address_panel1: {
        position: "relative",
        borderColor: "rgba(152, 160 ,169 ,0.3)",
        borderBottomWidth: 0.3,
        height: "21.7%",
        width: "95.1%",
        alignSelf: "center",
        justifyContent: "center",
        alignContent: "center",
        marginTop: "2.7%"
    },
    address_panel: {
        position: "relative",
        borderColor: "rgba(152, 160 ,169 ,0.3)",
        borderBottomWidth: 0.3,
        height: "21.7%",
        width: "95.1%",
        alignSelf: "center",
        justifyContent: "flex-start",
        alignContent: "center",
        display: "flex",
        flexDirection: "row"
    },
    address_panel2: {
        position: "relative",
        height: "21.7%",
        width: "95.1%",
        alignSelf: "center",
        justifyContent: "flex-start",
        alignContent: "center",
        display: "flex",
        flexDirection: "row",

    },
    scrollSearchs: {
        // backgroundColor:"#ffffff",
        // flex:1,
        flexDirection: "column",
        justifyContent: "flex-start",
        alignItems: "center",
        width: "100%",
        height: 50
    },
    scrollsearch: {
        height: "10%",
        width: "100%",
        flex: 1,
        zIndex: 99,
        backgroundColor: "#ffffff00",
    },
    searchinput: {
        // flex: 1,
        //    justifyContent:"center",
        alignSelf: "center",
        backgroundColor:"#fff",
        width: "95%",
        height:"80%",
        paddingStart:12,
        borderRadius:15,
        // textAlign: "start"
    },
    searchresult: {
        width: "100%",
        height: 35,
        marginTop: 10,
        paddingVertical: 7,
        borderRadius: 20,
        backgroundColor: "#fff",
        display: "flex",
        justifyContent: "center",
        alignSelf: "center"
    },
    searchresulttxt: {
        flex: 1,
        width: "100%",
        height: "100%",
        fontSize: 15,
        fontFamily: Fonts.regular,
        color: Colors.darkBlue,
        textAlign: "center",
        textAlignVertical: "center",
        paddingHorizontal: 10,
    },
    delivery: {
        height: 50,
        width: 343,
        position: "absolute",
        marginHorizontal: (width - 343) / 2,
        backgroundColor: "#FFFFFF",
        borderRadius: 100,
        flexDirection: "row",
        alignItems: "center"
    },
    zoomed: {
        // height:40,
        width: width ,
        // backgroundColor: "#e2e2e2",
        backgroundColor: "#F1F6FA",
        // borderBottomLeftRadius: 20,
        // borderBottomRightRadius: 20,
        // borderTopColor: "#ccc",
        // borderTopWidth: 1,
        justifyContent:"center"
        // zIndex:999,
        // alignSelf:"center"
    },
    addressbtn: {
        overflow: "hidden",
        position: "relative",
        display: "flex",
        flexDirection:"row",
        // borderRadius:20,
        top: 30,    
        zIndex: 999,
        width:width,
        // marginLeft:-10,
        height:70,
        backgroundColor: "#fff",
        // margin: 10,
        // width: width+10 ,
        // alignSelf: 'center',
        alignItems: "center",
        justifyContent: "center",
        shadowOffset: {
            width: 0,
            height: 5
        },
        elevation: 10,
        shadowColor: "#000",
        // shadowRadius: 1,
        shadowOpacity: .1,
    },
    addresstxt: {
        backgroundColor: "#fff",
        // flex: 1,
        width: "100%",
        fontFamily: Fonts.regular,
        color: Colors.darkBlue,
        fontSize: 21,
        fontWeight:"700",
        textAlign: 'center',
        // paddingHorizontal: 12,
        // paddingVertical: 16,
        paddingTop:"0%",
        // height: 60
    },
    switch: {
        //   width:32,
        //   height:32,
        //   flex:1,
        // padding:10,
        transform: [{ scaleX: .6 }, { scaleY: .6 }],
        marginHorizontal: 10
    },
    textDelivery: {
        flex: 2
    },
    locimg: {
        width: 64,
        height: 64,
        borderRadius: 8,
        overflow: "hidden",
        marginHorizontal: 15
        // flex:1
    },
    tag: {
        color: "#98A0A9",
        // backgroundColor:Colors.gray,
        paddingHorizontal: 6,
        paddingVertical: 4
    },
    tagsView: {
        flexDirection: "row"
    },
    tagV: {
        borderRadius: 100,
        marginHorizontal: 5,
        marginVertical: 7,
        backgroundColor: "#F1F6FA"
        // textAlign:"center"
    },
    textnoraml: {
        fontFamily: "SF Pro Text",
        fontSize: 11,
        fontWeight: "200",
        color: Colors.gray
    },
    nameLoc: {
        fontFamily: "SF Pro Display",
        fontSize: 15,
        fontWeight: "bold"
    },
    right: {
        flex: 2,
        flexDirection: "column"
    },
    locationBox: {
        width: width * .95,
        height: 96,
        backgroundColor: "#FFFFFF",
        borderRadius: 24,
        flexDirection: "row",
        marginHorizontal: 10,
        alignItems: "center"
    },
    sliders: {
        position: 'absolute',
        width: width,
        height: 96,
        bottom: 70
        // marginBottom:100
    },
    indicator: {
        paddingTop:5,
        backgroundColor: "#fff",
        width: width+width,
        height:116.6,
        marginLeft:"0%"
    },
    scroller: {

    },
    contentSCROLLER: {

    },
    wrapper: {
        flex: 1
    },
    map: {
        flex: 1
    }
})
const LOCATIONS = [
    {
        adresse: "Усачевский Рынок",
        color: typesIcons.blue,
        size: Sizes.normal,
        times: "10:00 - 23:00",
        position: '55.727685,37.567739',
        tags: ["Tea & Cream", "Full Pims"],
        uri: "https://res.cloudinary.com/dupagadir/image/upload/v1635788618/pimstea/f4525ba7eef917d22d53338ef17c214b_g4kbvm.jpg"
    },
    {
        adresse: "ТРЦ Европейский",
        color: typesIcons.darkblue,
        size: Sizes.big,
        times: "10:00 - 23:00",
        position: '55.744956,37.565933',
        tags: ["Tea & Cream", "Full Pims"],
        uri: "https://res.cloudinary.com/dupagadir/image/upload/v1635788618/pimstea/f4525ba7eef917d22d53338ef17c214b_g4kbvm.jpg"
    },
    {
        adresse: "Центральный рынок",
        color: typesIcons.pink,
        size: Sizes.normal,
        times: "10:00 - 23:00",
        position: '55.766808,37.624366',
        tags: ["Tea & Cream", "Full Pims"],
        uri: "https://res.cloudinary.com/dupagadir/image/upload/v1635788618/pimstea/f4525ba7eef917d22d53338ef17c214b_g4kbvm.jpg"
    },
    {
        adresse: "ТЦ Авиапарк",
        color: typesIcons.blue,
        size: Sizes.normal,
        times: "10:00 - 23:00",
        position: '55.793228,37.531232',
        tags: ["Tea & Cream", "Full Pims"],
        uri: "https://res.cloudinary.com/dupagadir/image/upload/v1635788618/pimstea/f4525ba7eef917d22d53338ef17c214b_g4kbvm.jpg"
    },
    {
        adresse: "Вокруг света",
        color: typesIcons.orange,
        size: Sizes.normal,
        times: "10:00 - 23:00",
        position: '55.758125,37.624267',
        tags: ["Tea & Cream", "Full Pims"],
        uri: "https://res.cloudinary.com/dupagadir/image/upload/v1635788618/pimstea/f4525ba7eef917d22d53338ef17c214b_g4kbvm.jpg"
    },
    {
        adresse: "Парк Горького 1",
        color: typesIcons.orange,
        size: Sizes.normal,
        times: "10:00 - 23:00",
        position: '55.726639,37.595869',
        tags: ["Tea & Cream", "Full Pims"],
        uri: "https://res.cloudinary.com/dupagadir/image/upload/v1635788618/pimstea/f4525ba7eef917d22d53338ef17c214b_g4kbvm.jpg"
    },
    {
        adresse: "Башня Империя",
        color: typesIcons.pink,
        size: Sizes.normal,
        times: "10:00 - 23:00",
        position: '55.748179,37.540245',
        tags: ["Tea & Cream", "Full Pims"],
        uri: "https://res.cloudinary.com/dupagadir/image/upload/v1635788618/pimstea/f4525ba7eef917d22d53338ef17c214b_g4kbvm.jpg"
    },
]
const mapCustomStyle = [
    {
        "featureType": "administrative.land_parcel",
        "elementType": "geometry.fill",
        "stylers": [
            {
                "visibility": "on"
            }
        ]
    },
    {
        "featureType": "landscape",
        "elementType": "geometry.fill",
        "stylers": [
            {
                "color": "#f6f6ff"
            },
            {
                "visibility": "on"
            }
        ]
    },
    {
        "featureType": "landscape.natural.terrain",
        "elementType": "geometry.fill",
        "stylers": [
            {
                "visibility": "on"
            }
        ]
    },
    {
        "featureType": "poi.business",
        "stylers": [
            {
                "visibility": "off"
            }
        ]
    },
    {
        "featureType": "road",
        "elementType": "labels.icon",
        "stylers": [
            {
                "visibility": "off"
            }
        ]
    },
    {
        "featureType": "road.highway",
        "elementType": "geometry.fill",
        "stylers": [
            {
                "color": "#fff8d1"
            },
            {
                "visibility": "on"
            }
        ]
    },
    {
        "featureType": "transit",
        "stylers": [
            {
                "visibility": "off"
            }
        ]
    },
    {
        "featureType": "water",
        "elementType": "geometry.fill",
        "stylers": [
            {
                "color": "#54a4ff"
            },
            {
                "visibility": "on"
            }
        ]
    }
]
export default Map2
