import React, { useState } from 'react'
import { View, Text, StyleSheet, KeyboardAvoidingView, Dimensions, Alert, TouchableOpacity, Pressable, TextInput,Keyboard } from 'react-native'
import MapView, { LatLng, Region } from 'react-native-maps'
import { Polygon } from 'react-native-maps'
import Animated, { Extrapolate, interpolate, useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated'
import CloseIcon from '../components/mapComponents/closeIcon'
import LocationIcon from '../components/mapComponents/LocationIcon'
import MarkerIcon, { Sizes, typesIcons } from '../components/maps/MarkerIcon'
import { AddressType } from '../models/Address/Address'
import { useStores } from '../models/rootStore'
import { Colors, Fonts, Shadows, togglehaptic } from '../tools'
import { MapMarkerIcon } from '../components/basket'
import { TouchableWithoutFeedback } from 'react-native-gesture-handler'


var url_google_maps = "https://maps.googleapis.com/maps/api/geocode/json?latlng=";
var google_api_key = "&key=AIzaSyAhCd1mxv56agdQv43Jw6Oj0ds3dsIqE8M&language=Ru";

type FormAdd = {
    route: string,
    coords: string,
    street: string,
    building: string,
    city: string
}
type SaveData = {
    id: string,
    building: string,
    street: string,
    city: string,
    route: string,
    coords: string,
    status: boolean,
    appartement: string,
    etage: string,
    front_door: string,
    itercom_code: string,
}
var get_data: SaveData;

interface Props {
    navigation: any
}
async function GetInfo(url: string) {
   
}


const AnimatedPressable = Animated.createAnimatedComponent(Pressable);
const { width, height } = Dimensions.get("screen");
const NewMap = ({ navigation }: Props) => {
    // let { ref } = navigation.state.params;
    const { usersStore, AddressStore } = useStores();
    const [isDelEnabled, setIsDelEnabled] = useState(false);
    // const [Latitude, setLatitude] = useState(Number(usersStore.cords.lat))
    // const [Longitude, setLongitude] = useState(Number(usersStore.cords.lon))
    // const [Latitude3, setLatitude3] = useState(Number(usersStore.cords.lat))
    // const [Longitude3, setLongitude3] = useState(Number(usersStore.cords.lon))
    // const [URL, setUrl] = useState(url_google_maps + Latitude + "," + Longitude + google_api_key)
    // const goBack = () => {
    //     navigation.goBack()
    //     ref?.current?.show()
    // }
    const progress9 = useSharedValue(0);
    const [Checking, setChecking] = useState<boolean>(false)
    const initiallayoutY = useSharedValue(0);

    const scaleAnimation = useAnimatedStyle(() => {
        return {
            transform: [{
                scale: interpolate(progress9.value, [0, 1], [1, .98], Extrapolate.CLAMP)
            }]
        }
    })
    const [Itercom, setItercom] = useState<string>("Не указано")
    const [Sflat, setSflat] = useState<string>("Не указано")
    const [Sfloor, setFloor] = useState<string>("Не указано")
    const [FrontDoor, setFrontDoor] = useState<string>("Не указано")
    const [FormatedAddrress, setFormatedAddress] = useState<SaveData>({
        id: "Не указано",
        building: "Не указано",
        street: "Не указано",
        city: "Не указано",
        route: "Не указано",
        coords: "Не указано",
        status: false,
        appartement: "Не указано",
        etage: "Не указано",
        front_door: "Не указано",
        itercom_code: "Не указано",
    })
    const [CheckingTitle,setCheckingTitle]=useState<boolean>(false)
    //console.log("FormatedAdress : ",FormatedAddrress)
    //console.log("Get_dat : ",get_data)


    return (
            <KeyboardAvoidingView
                behavior="padding"
                style={styles.container}
                contentContainerStyle={styles.container}

            >
                <View style={styles.wrapper}>
                {/* <Animated.View // for calibrate  for marker icon
                        style={{
                            height:height-300,
                            width:width,
                            flexDirection: "column",
                            justifyContent: "space-around",
                            alignItems: "center",
                            position:"absolute",
                            zIndex:999
                        }}>
                        <View
                            style={{
                                bottom: "0%",
                                right: "0%%",
                                margin: "auto",
                                opacity: 0.4
                            }}
                        >
                            <MapMarkerIcon />
                        </View>
                    </Animated.View> */}
                    <Animated.View style={{
                        height: 119,
                        width: width,
                        backgroundColor: Colors.white,
                        position: "absolute",
                        zIndex: 9,
                        top: 0,
                        left: 0,
                        flexDirection: "row",
                        paddingBottom: 16,
                        shadowColor: "#000",
                        shadowOffset: {
                            width: 0,
                            height: 3,
                        },
                        shadowOpacity: .07,
                        shadowRadius: 12,

                        elevation: 10
                    }}>
                        <Animated.View style={{
                            width: "100%",
                            position: "absolute",
                            bottom: 0,
                            height: 76,
                            flexDirection: "row",
                            justifyContent: "space-between",
                            alignItems: "center",
                            paddingHorizontal: 16,
                        }}>
                            <TouchableOpacity
                                // onPress={goBack}
                                style={{
                                    flex: 1,
                                    backgroundColor: Colors.transparent
                                }}>
                                <CloseIcon size={27} />
                            </TouchableOpacity>
                            <Animated.View style={{
                                flex: 10,
                                flexDirection: "column",
                                justifyContent: "center",
                                alignItems: "center",
                            }}>
                                <Text allowFontScaling={false} style={{
                                    fontFamily: Fonts.regular,
                                    fontSize: 21,
                                    fontWeight: "700",
                                    color: "#000",
                                }}>
                                    {
                                       get_data?.street ? get_data?.street.slice(0,14) + "," + get_data?.building : FormatedAddrress?.street ? FormatedAddrress.street.slice(0,14) + "," + FormatedAddrress?.building : "Не указано"
                                    }
                                </Text>
                            </Animated.View>
                        </Animated.View>
                    </Animated.View>
                    <Animated.View style={{
                        position: "absolute",
                        right: 0,
                        bottom: height / 4,
                        width: 42,
                        marginRight: 13,
                        height: height / 4,
                        flexDirection: "column",
                        justifyContent: "space-between",
                        zIndex: 1
                    }}>

                        <Animated.View
                        style={{
                            height:"100%",
                            width:"100%",
                            flexDirection: "column",
                            justifyContent: "space-around",
                            alignItems: "center"
                        }}>
                        <View
                            style={{
                                position: "absolute",
                                bottom: "24%",
                                right: "424%"
                            }}
                        >
                            <MapMarkerIcon />
                        </View>
                    </Animated.View>

                        <TouchableOpacity
                            onPress={() => {
                                fetch(url_google_maps + Number(usersStore?.cords.lat) + "," +Number(usersStore?.cords.lon) + google_api_key, {
                                    method: 'get'
                                }).then((res) => {
                                    return res.json()
                                }).then((data) => {
                                    setFormatedAddress({
                                        id: data.results[0].place_id,
                                        building: data.results[0].address_components[0].short_name,
                                        street: data.results[0].address_components[1].short_name,
                                        city: data.results[0].address_components[3].short_name,
                                        route: data.results[0].formatted_address,
                                        coords: data.results[0].geometry.location.lat + "," + data.results[0].geometry.location.lng,
                                        status: false,
                                        appartement: "Не указано",
                                        etage: "Не указано",
                                        front_door: "Не указано",
                                        itercom_code: "Не указано",
                                    })
                                    get_data = {
                                        id: data.results[0].place_id,
                                        building: data.results[0].address_components[0].short_name,
                                        street: data.results[0].address_components[1].short_name,
                                        city: data.results[0].address_components[3].short_name,
                                        route: data.results[0].formatted_address,
                                        coords: data.results[0].geometry.location.lat + "," + data.results[0].geometry.location.lng,
                                        status: false,
                                        appartement: "Не указано",
                                        etage: "Не указано",
                                        front_door: "Не указано",
                                        itercom_code: "Не указано",
                                    }
                                    setCheckingTitle(false)
                                    setChecking(true)
                                })
                            }}
                            style={{
                                position: "absolute",
                                bottom: "-105%",
                                height: "40%",
                                zIndex: 100,


                            }}
                        >
                            <LocationIcon

                            />
                        </TouchableOpacity>
                    </Animated.View>
                    {
                        !Checking ? <MapView
                        showsUserLocation={true}
                        zoomEnabled={true}
                        style={styles.map}
                        mapType={"standard"}
                        
                        initialRegion={{
                            ...{
                                latitude: Number(usersStore?.cords.lat),
                                longitude: Number(usersStore?.cords.lon)
                            },
                            latitudeDelta: 0.0522,
                            longitudeDelta: 0.0321
                        } as Region}
                        onRegionChange = {(r: Region) =>{
                           
                        }}
                        onRegionChangeComplete={(r: Region) => {

                            fetch(url_google_maps + r.latitude + "," + r.longitude + google_api_key, {
                                method: 'get'
                            }).then((res) => {
                                return res.json()
                            }).then((data) => {
                                setFormatedAddress({
                                    id: data.results[0].place_id,
                                    building: data.results[0].address_components[0].short_name,
                                    street: data.results[0].address_components[1].short_name,
                                    city: data.results[0].address_components[3].short_name,
                                    route: data.results[0].formatted_address,
                                    coords: data.results[0].geometry.location.lat + "," + data.results[0].geometry.location.lng,
                                    status: false,
                                    appartement: "Не указано",
                                    etage: "Не указано",
                                    front_door: "Не указано",
                                    itercom_code: "Не указано",
                                })
                                get_data = {
                                    id: data.results[0].place_id,
                                    building: data.results[0].address_components[0].short_name,
                                    street: data.results[0].address_components[1].short_name,
                                    city: data.results[0].address_components[3].short_name,
                                    route: data.results[0].formatted_address,
                                    coords: data.results[0].geometry.location.lat + "," + data.results[0].geometry.location.lng,
                                    status: false,
                                    appartement: "Не указано",
                                    etage: "Не указано",
                                    front_door: "Не указано",
                                    itercom_code: "Не указано",
                                }
                            })
                        }}
                    >
                        {

                            isDelEnabled ?
                                <Polygon
                                    coordinates={ZONES[0]}
                                    strokeColor="#4390E6"
                                    fillColor="rgba(67,144,230,0.2)"
                                    strokeWidth={1}
                                />
                                : LOCATIONS.map((p, i) => <MarkerIcon key={i}
                                    color={p.color}
                                    size={p.size}
                                    cords={{
                                        latitude: Number(p.position.split(',')[0].replace(/ /g, '')),
                                        longitude: Number(p.position.split(',')[1].replace(/ /g, ''))
                                    }} />)
                        }
                    </MapView> 
                            :
                    <MapView
                        followsUserLocation={true}
                        showsUserLocation={true}
                        zoomEnabled={true}
                        style={styles.map}
                        mapType={"standard"}
                        
                        region={{
                            ...{
                                latitude: !CheckingTitle ? Number(usersStore?.cords.lat) : Number(get_data.coords.split(",")[0]),
                                longitude: !CheckingTitle ? Number(usersStore?.cords.lon) : Number(get_data.coords.split(",")[1])
                            },
                            latitudeDelta: 0.0522,
                            longitudeDelta: 0.0321
                        } as Region}
                        onRegionChange={(r: Region) => {
                            fetch(url_google_maps + r.latitude + "," + r.longitude + google_api_key, {
                                method: 'get'
                            }).then((res) => {
                                return res.json()
                            }).then((data) => {
                                
                                setFormatedAddress({
                                    id: data.results[0].place_id,
                                    building: data.results[0].address_components[0].short_name,
                                    street: data.results[0].address_components[1].short_name,
                                    city: data.results[0].address_components[3].short_name,
                                    route: data.results[0].formatted_address,
                                    coords: data.results[0].geometry.location.lat + "," + data.results[0].geometry.location.lng,
                                    status: false,
                                    appartement: "Не указано",
                                    etage: "Не указано",
                                    front_door: "Не указано",
                                    itercom_code: "Не указано",
                                })
                                get_data = {
                                    id: data.results[0].place_id,
                                    building: data.results[0].address_components[0].short_name,
                                    street: data.results[0].address_components[1].short_name,
                                    city: data.results[0].address_components[3].short_name,
                                    route: data.results[0].formatted_address,
                                    coords: data.results[0].geometry.location.lat + "," + data.results[0].geometry.location.lng,
                                    status: false,
                                    appartement: "Не указано",
                                    etage: "Не указано",
                                    front_door: "Не указано",
                                    itercom_code: "Не указано",
                                }
                            })
                        }}
                        onRegionChangeComplete={(r: Region) => {

                            setChecking(false)
                            
                        }}
                        >
                    </MapView>
                    }
                </View>
                {/* <TouchableWithoutFeedback onPress={Keyboard.dismiss}> */}

                        <Animated.View
                        style={[{
                            width: "100%",
                            height: 300,
                            backgroundColor: "#fff",
                            ...Shadows.header,
                            zIndex: 99
                        }, scaleAnimation]}
                    >
                        <TouchableWithoutFeedback 
                            onPress={Keyboard.dismiss}
                        >
                        <Animated.View
                            onLayout={(ev) => {
                                ev.preventDefault()
                                initiallayoutY.value = ev.nativeEvent.layout.y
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
                                    <View style={{ display:"flex", flexDirection:"row"}}>
                                        <TextInput
                                            style={styles.addres_panel_title}
                                            returnKeyType="done"
                                            placeholderTextColor={"#000"}
                                            onEndEditing={(d) => {

                                                    let params = d.nativeEvent.text
                                                    if (params.includes(", ")) {
                                                        params.split(', ').join('+')

                                                    } else if (params.includes(",")) {
                                                        params.split(',').join('+')

                                                    } else if (params.includes(" ")) {
                                                        params.split(' ').join('+')
                                                    }
                                                    fetch("https://maps.googleapis.com/maps/api/geocode/json?address=" + "Москва" + params + google_api_key, {
                                                        method: 'get'
                                                    }).then((res) => {
                                                        return res.json()
                                                    }).then((data) => {
                                                
                                                        if (data.status == "OK") {
                                                            setFormatedAddress({
                                                                id: data.results[0].place_id,
                                                                building: data.results[0].address_components[0].short_name,
                                                                street: data.results[0].address_components[1].short_name,
                                                                city: data.results[0].address_components[3].short_name,
                                                                route: data.results[0].formatted_address,
                                                                coords: data.results[0].geometry.location.lat + "," + data.results[0].geometry.location.lng,
                                                                status: false,
                                                                appartement: "Не указано",
                                                                etage: "Не указано",
                                                                front_door: "Не указано",
                                                                itercom_code: "Не указано",
                                                            })
                                                            get_data = {
                                                                id: data.results[0].place_id,
                                                                building: data.results[0].address_components[0].short_name,
                                                                street: data.results[0].address_components[1].short_name,
                                                                city: data.results[0].address_components[3].short_name,
                                                                route: data.results[0].formatted_address,
                                                                coords: data.results[0].geometry.location.lat + "," + data.results[0].geometry.location.lng,
                                                                status: false,
                                                                appartement: "Не указано",
                                                                etage: "Не указано",
                                                                front_door: "Не указано",
                                                                itercom_code: "Не указано",
                                                            }
                                                                setCheckingTitle(true)
                                                                setChecking(true)
                                                        }
                                                    })
                                                }

                                            }
                                            >
                                                {get_data?.street ? get_data?.street + "," + get_data?.building : FormatedAddrress?.street ? FormatedAddrress.street.slice(0,14) + "," + FormatedAddrress?.building : "Не указано"}
                                        </TextInput>
                                    </View>
                                    <Text allowFontScaling={false} style={styles.addres_panel_text}>
                                        {get_data?.city ? get_data.city : "Не указано"}
                                    </Text>
                                </View>
                            </View>
                            <View style={styles.address_panel} >
                                <View style={styles.box1}>
                                    <Text allowFontScaling={false} style={styles.addres_panel_text}>
                                        Подъезд
                                    </Text>
                                    <TextInput
                                        style={{
                                            fontWeight: "700",
                                            fontSize: Dimensions.get("window").height * 0.02,
                                            color: "#000"

                                        }}
                                        returnKeyType="done"
                                        placeholderTextColor={"#98A0A9"}
                                        onEndEditing={(d) => {

                                            setFrontDoor(d.nativeEvent.text)
                                        }}

                                        placeholder={FrontDoor} />
                                </View>
                                <View style={{ justifyContent: "center", }}>
                                    <Text allowFontScaling={false}  style={styles.addres_panel_text}>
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
                                        onEndEditing={(d) => {
                                            setItercom(d.nativeEvent.text)

                                        }}

                                        placeholder={Itercom} />
                                </View>
                            </View>
                            <View style={styles.address_panel2} >
                                <View style={styles.box1}>
                                    <Text style={styles.addres_panel_text}>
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
                                        
                                        onChangeText = {(d) =>{
                                            setSflat(d)
                                        }}
                                        onEndEditing={(d) => {

                                            setSflat(d.nativeEvent.text)
                                            
                                        }}
                                        placeholder={Sflat} />
                                </View>
                                <View style={{ justifyContent: "center" }} >
                                    <Text style={styles.addres_panel_text}>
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
                                        onChangeText = {(d) =>{
                                            setFloor(d)
                                        }}
                                        onEndEditing={(d) => {
                                            setFloor(d.nativeEvent.text)
                                        }}

                                        placeholder={Sfloor} />
                                </View>
                            </View>                           
                        </Animated.View>
                        </TouchableWithoutFeedback>
                        

                        <AnimatedPressable
                                onPress={() => {
                                    // console.log(get_data)
                                    if (Sflat === "Не указано" ||
                                        Sfloor === "Не указано" ) {
                                            // console.log(Sflat,Sfloor)
                                            Alert.alert("Проверьте ваш адрес")
                                    }
                                    else {
                                        let new_addres: AddressType = {
                                            id: get_data.id,
                                            city: get_data.city == "Москва" ? get_data.city : get_data.city,
                                            route: get_data.city == "Москва" ? get_data.route : get_data.route,
                                            corpos: get_data.city == "Москва" ? get_data.street : get_data.street,
                                            home: get_data.city == "Москва" ? get_data.building : get_data.building,
                                            homephone: "string",
                                            appartement: Sflat,
                                            coords: get_data.city == "Москва" ? get_data.coords : get_data.coords,
                                            etage: Sfloor,
                                            status: AddressStore.list.length == 0 ? true : get_data.status,
                                            front_door: FrontDoor,
                                            tercom_code: Itercom,
                                            coordsLon: get_data.city == "Москва" ? get_data.coords.split(',')[0] : "37.6172",
                                            coordsLat: get_data.city == "Москва" ? get_data.coords.split(',')[1] : "55.7558"
                                        }
                                    
                                            AddressStore.addAddress(new_addres)
                                            navigation.goBack()
                                        


                                    }
                                }}
                                onPressIn={(_) => {
                                    // console.log("sss")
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
                                style={[{
                                    marginTop: "-19.7%",
                                    position: "relative",
                                    width: "91.46%",
                                    alignSelf: "center",
                                    justifyContent: "center",
                                    alignContent: "center",
                                    height: "16.7%",
                                    borderRadius: 38,
                                    backgroundColor: Colors.biskyBlue,
                                    ...Shadows.header,
                                    zIndex: 99
                                }, scaleAnimation]}
                            >
                                <Text style={{
                                    fontFamily: Fonts.regular,
                                    fontSize: 17,
                                    fontWeight: "800",
                                    color: "#fff",
                                    textAlign: "center",

                                }}>
                                    Готово
                                </Text>
                            </AnimatedPressable>
                    </Animated.View>
            </KeyboardAvoidingView>

        )
}

const styles = StyleSheet.create({
    container: {

        height: "100%"
    },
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
    locimg: {
        width: 64,
        height: 64,
        borderRadius: 8,
        overflow: "hidden",
        marginHorizontal: 15
    },
    tag: {
        color: "#98A0A9",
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
        width: Dimensions.get("screen").width * .9 + 20,
        height: 96,
        backgroundColor: "#FFFFFF",
        borderRadius: 24,
        flexDirection: "row",
        marginHorizontal: 20,
        alignItems: "center"
    },
    sliders: {
        position: 'absolute',
        width: Dimensions.get("screen").width,
        height: 96,
        bottom: Dimensions.get("screen").height / 4,
        zIndex: 9
    },
    scroller: {

    },
    contentSCROLLER: {

    },
    wrapper: {
        flex: 1,
        position: "relative"
    },
    map: {
        flex: 1,
        position: "relative"
    }
})
const ZONES: Array<Array<LatLng>> = [
    [
        {
            longitude: 37.6261927,
            latitude: 55.7594484,
        },
        {
            longitude: 37.6200129,
            latitude: 55.7591586,
        },
        {
            longitude: 37.6213862,
            latitude: 55.7579995,
        },
        {
            longitude: 37.6177813,
            latitude: 55.7571302,
        },
        {
            longitude: 37.619498,
            latitude: 55.7560677,
        },
        {
            longitude: 37.6219012,
            latitude: 55.7563574,
        },
        {
            longitude: 37.6255061,
            latitude: 55.7544255,
        },
        {
            longitude: 37.6304843,
            latitude: 55.756454,
        },
        {
            longitude: 37.6261927,
            latitude: 55.7594484,
        }
    ]
]
export const LOCATIONS = [
    {
        adresse: "Малая Бронная ул., 15Б",
        color: typesIcons.blue,
        size: Sizes.normal,
        times: "10:00 - 23:00",
        position: '55.766848822114305, 37.624160898251205',
        tags: ["Tea & Cream", "Full Pims"],
        uri: "https://res.cloudinary.com/dupagadir/image/upload/v1635788618/pimstea/f4525ba7eef917d22d53338ef17c214b_g4kbvm.jpg"
    },
    {
        adresse: "Малая Бронная ул., 15Б",
        color: typesIcons.darkblue,
        size: Sizes.big,
        times: "10:00 - 23:00",
        position: '55.76495746189885, 37.644427468855994',
        tags: ["Tea & Cream", "Full Pims"],
        uri: "https://res.cloudinary.com/dupagadir/image/upload/v1635788618/pimstea/f4525ba7eef917d22d53338ef17c214b_g4kbvm.jpg"
    },
    {
        adresse: "Малая Бронная ул., 15Б",
        color: typesIcons.pink,
        size: Sizes.normal,
        times: "10:00 - 23:00",
        position: '55.76550834826208, 37.601342435572',
        tags: ["Tea & Cream", "Full Pims"],
        uri: "https://res.cloudinary.com/dupagadir/image/upload/v1635788618/pimstea/f4525ba7eef917d22d53338ef17c214b_g4kbvm.jpg"
    },
    {
        adresse: "Малая Бронная ул., 15Б",
        color: typesIcons.blue,
        size: Sizes.normal,
        times: "10:00 - 23:00",
        position: '55.76330475610698, 37.62484336281781',
        tags: ["Tea & Cream", "Full Pims"],
        uri: "https://res.cloudinary.com/dupagadir/image/upload/v1635788618/pimstea/f4525ba7eef917d22d53338ef17c214b_g4kbvm.jpg"
    },
    {
        adresse: "Малая Бронная ул., 15Б",
        color: typesIcons.orange,
        size: Sizes.normal,
        times: "10:00 - 23:00",
        position: '55.7544891420362, 37.64018424588106',
        tags: ["Tea & Cream", "Full Pims"],
        uri: "https://res.cloudinary.com/dupagadir/image/upload/v1635788618/pimstea/f4525ba7eef917d22d53338ef17c214b_g4kbvm.jpg"
    },
    {
        adresse: "Малая Бронная ул., 15Б",
        color: typesIcons.orange,
        size: Sizes.normal,
        times: "10:00 - 23:00",
        position: '55.7706495789847, 37.61472490803143',
        tags: ["Tea & Cream", "Full Pims"],
        uri: "https://res.cloudinary.com/dupagadir/image/upload/v1635788618/pimstea/f4525ba7eef917d22d53338ef17c214b_g4kbvm.jpg"
    },
    {
        adresse: "Малая Бронная ул., 15Б",
        color: typesIcons.pink,
        size: Sizes.normal,
        times: "10:00 - 23:00",
        position: '55.74554587202951, 37.63128949888013',
        tags: ["Tea & Cream", "Full Pims"],
        uri: "https://res.cloudinary.com/dupagadir/image/upload/v1635788618/pimstea/f4525ba7eef917d22d53338ef17c214b_g4kbvm.jpg"
    },
]
export default NewMap