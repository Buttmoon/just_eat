import React, { useState } from 'react'
import { View,ScrollView, Text, StyleSheet, Dimensions, Image, TouchableOpacity, Switch } from 'react-native'
//import { ScrollView } from 'react-native-gesture-handler'
import MapView, { LatLng, Marker, Region } from 'react-native-maps'
import { Polygon } from 'react-native-maps'
import Adresse from '../components/Adresse'
import CloseIcon from '../components/buttons/CloseIcon'
import DastavkaIcon from '../components/maps/DastavkaIcon'
import MarkerIcon, { Sizes, typesIcons } from '../components/maps/MarkerIcon'
import { Colors } from '../tools'

interface Props {
    navigation: any
}

const Map = ({ navigation }: Props) => {
    const [isDelEnabled, setIsDelEnabled] = useState(false);
    const toggleSwitch = () => setIsDelEnabled(previousState => !previousState);
    const [Position, setPosition] = useState<Region>({
        latitude: 55.7558,
        longitude: 37.6172,
        latitudeDelta: 0.0922,
        longitudeDelta: 0.0421,
    })
    return (
        <View style={styles.wrapper}>
            <MapView
                //provider={"google"}
               // zoomControlEnabled={true}
                zoomEnabled={true}
                style={styles.map}
                pitchEnabled={false}
                cacheEnabled={false}
                loadingEnabled={true}
                initialRegion={Position}
                mapType={"standard"}
                // camera={{
                //     center: ,
                //     zoom: 45,
                //     heading:0,
                //     pitch: 1,
                //     altitude: 5
                // }}
                region={isDelEnabled ?  {
                    ...{
                        latitude: ZONES[0][0].latitude - 0.015,
                        longitude: ZONES[0][0].longitude
                    },
                    latitudeDelta: 0.0522,
                    longitudeDelta: 0.0321
                } as Region: Position }
                onRegionChange={(r: Region) => setPosition(r)}
            >
                {
                    
                    isDelEnabled ?
                    <Polygon 
                    coordinates={ZONES[0]}
                    strokeColor="#4390E6"
                    fillColor="rgba(67,144,230,0.2)"
                    strokeWidth={1}
                     />
                   :LOCATIONS.map((p, i) => <MarkerIcon key={i}
                    color={p.color}
                    size={p.size}
                    cords={{
                        latitude: Number(p.position.split(',')[0].replace(/ /g, '')),
                        longitude: Number(p.position.split(',')[1].replace(/ /g, ''))
                    }} />)
                }
            </MapView>
            <View style={{ ...styles.delivery, bottom: isDelEnabled ? 330 : 176 }}>
                <DastavkaIcon style={{
                    marginHorizontal: 15
                }} />
                <Text allowFontScaling={false} style={styles.textDelivery}>
                    Зоны доставки
                </Text>
                <Switch
                    style={styles.switch}
                    shouldRasterizeIOS={true}
                    trackColor={{ false: "#98A0A9", true: "#f4f3f4" }}
                    thumbColor={isDelEnabled ? "#4bf562" : "#f4f3f4"}
                    ios_backgroundColor="#98A0A9"
                    onValueChange={toggleSwitch}
                    value={isDelEnabled}
                />
            </View>
            <TouchableOpacity
                style={{
                    position: "absolute",
                    top: 60,
                    elevation: 12
                }}
                onPress={() => navigation.navigate("Home")} >
                <CloseIcon />
            </TouchableOpacity>
            {
                isDelEnabled ? <Adresse /> : <View style={styles.sliders}>
                    <ScrollView
                        style={styles.scroller}
                        contentContainerStyle={styles.contentSCROLLER}
                        automaticallyAdjustContentInsets={true}
                        contentInsetAdjustmentBehavior={"automatic"}
                        horizontal={true}
                        showsHorizontalScrollIndicator={false}
                    >
                        {
                            LOCATIONS.map((d, i) => <TouchableOpacity
                                onPress={() => setPosition({
                                    latitude: Number(d.position.split(',')[0].replace(/ /g, '')),
                                    longitude: Number(d.position.split(',')[1].replace(/ /g, '')),
                                    latitudeDelta: 0.0922,
                                    longitudeDelta: 0.0421,
                                })}
                                key={i}>
                                <View style={styles.locationBox}>
                                    <Image source={{
                                        uri: d.uri
                                    }} style={styles.locimg} />
                                    <View style={styles.right} >
                                        <Text allowFontScaling={false} style={styles.nameLoc}>
                                            {d.adresse}
                                        </Text>
                                        <Text allowFontScaling={false} style={styles.textnoraml}>
                                            {d.times}
                                        </Text>
                                        <View style={styles.tagsView}>
                                            {
                                                d.tags.map((r, i) => <View key={i} style={styles.tagV}>
                                                    <Text allowFontScaling={false} style={styles.tag}>
                                                        {r}
                                                    </Text>
                                                </View>
                                                )
                                            }
                                        </View>
                                    </View>
                                </View>
                            </TouchableOpacity>)
                        }
                    </ScrollView>
                </View>}
        </View>
    )
}
export const ScollerList = ({setPosition}:{
    setPosition:(Region:Region)=>any
})=>(
    <View style={styles.sliders}>
                    <ScrollView
                        style={styles.scroller}
                        contentContainerStyle={styles.contentSCROLLER}
                        automaticallyAdjustContentInsets={true}
                        contentInsetAdjustmentBehavior={"automatic"}
                        horizontal={true}
                        // snapToAlignment='center'
                        scrollEventThrottle={16}
                        
                        snapToInterval={Dimensions.get("screen").width*.9}
                        showsHorizontalScrollIndicator={false}
                    >
                        {
                            LOCATIONS.map((d, i) => <TouchableOpacity
                                onPress={() => setPosition({
                                    latitude: Number(d.position.split(',')[0].replace(/ /g, '')),
                                    longitude: Number(d.position.split(',')[1].replace(/ /g, '')),
                                    latitudeDelta: 0.0922,
                                    longitudeDelta: 0.0421,
                                })}
                                key={i}>
                                <View style={styles.locationBox}>
                                    <Image source={{
                                        uri: d.uri
                                    }} style={styles.locimg} />
                                    <View style={styles.right} >
                                        <Text allowFontScaling={false} style={styles.nameLoc}>
                                            {d.adresse}
                                        </Text>
                                        <Text allowFontScaling={false} style={styles.textnoraml}>
                                            {d.times}
                                        </Text>
                                        <View style={styles.tagsView}>
                                            {
                                                d.tags.map((r, i) => <View key={i} style={styles.tagV}>
                                                    <Text allowFontScaling={false} style={styles.tag}>
                                                        {r}
                                                    </Text>
                                                </View>
                                                )
                                            }
                                        </View>
                                    </View>
                                </View>
                            </TouchableOpacity>)
                        }
                    </ScrollView>
                </View>
)
const styles = StyleSheet.create({
    delivery: {
        height: 50,
        width: 343,
        position: "absolute",
        marginHorizontal: (Dimensions.get("screen").width - 343) / 2,
        backgroundColor: "#FFFFFF",
        borderRadius: 100,
        flexDirection: "row",
        alignItems: "center"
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
        width: Dimensions.get("screen").width*.9+20,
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
        bottom: Dimensions.get("screen").height/4,
        zIndex:9
        // marginBottom:100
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
export default Map
