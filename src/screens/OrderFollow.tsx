import React, { useRef, useState } from 'react'
import { View, TouchableOpacity, Text, ScrollView, StyleSheet, Dimensions } from 'react-native'
//import { TouchableOpacity } from 'react-native-gesture-handler';
import MapView, { Region } from 'react-native-maps';
import Animated from 'react-native-reanimated';
import { isScaleX } from 'react-native-redash';
import DeliveryServices from '../components/DeliveryServices';
import HeaderOrder from '../components/Header'
import CloseIcon from '../components/mapComponents/closeIcon';
import { useStores } from '../models/rootStore';
import { Colors } from '../tools';

interface Props {
    navigation: any
}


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
            // console.log(data)
        })
}


const OrderFollow = ({ navigation }: Props) => {
    const {usersStore} = useStores()
    const scroller = useRef(null);
    const [opendelete, setOpenDelete] = useState(false);
    const [Position, setPosition] = useState({
        latitude: 55.7558,
        longitude: 37.6172,
        latitudeDelta: 0.0922,
        longitudeDelta: 0.0421,
    }); 
    const [status,setStatus] = useState()
    async function GetOrderStatus(params : string) {
        fetch( "https://b2b.taxi.yandex.net/b2b/cargo/integration/v2/claims/info/?claim_id="+params,{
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
        }).then((res) => {return res.json()})
            .then((data) =>{
                    if(data.status == "performer_lookup" || data.status =="performer_found" || data.status =="pickuped" || data.satus == "delivered_finish" )
                        setStatus(data.status)
            })
            
    }
    // AcceptOrder(usersStore.claim_id)
    GetOrderStatus(usersStore.claim_id)
    setInterval(() => {
        GetOrderStatus(usersStore.claim_id)
    }, 15000
    );
    // console.log("status",status)
    return (
        <View style={styles.Orders}>
             
             <MapView
                userInterfaceStyle="light"
                style={styles.map}
                initialRegion={Position}
                camera={{
                    center: {
                        latitude: 55.7558,
                        longitude: 37.6172,
                    },
                    zoom: 49,
                    heading:0,
                    pitch: 1,
                    altitude: 5
                }}
                // region={{
                //     latitude: 55.7558,
                //     longitude: 37.6172,
                //     latitudeDelta: 0.0922,
                //     longitudeDelta: 0.0421,
                // }}
                onRegionChange={(r: Region) => setPosition(r)}
            >
            </MapView>
            {/* <HeaderOrder  setOpenDelete={setOpenDelete} nav={navigation} orderid={usersStore.claim_id} />
            */}        
            <View
                style={{
                    position:"absolute",
                    top:0,
                    right:0,
                    width:"100%",
                    height:120,
                    backgroundColor:"#fff",
                    justifyContent:"center",
                    alignItems:"center",
                    paddingTop:27
                }}
             >
                 <TouchableOpacity style={{
                     position: "absolute",
                     left: 20,
                     top: 55
                 }}
                    onPress={()=>{
                        navigation.navigate("Home")
                    }}  
                >
                    <CloseIcon size={35}/>
                 </TouchableOpacity>
                <Text style={{
                    fontFamily:"SF Pro Display",
                    fontSize:21,
                    fontWeight:"bold",
                    color:Colors.darkBlue,
                    // flex:3,
                    textAlign:"center"
                }}>Мой заказ</Text>
                <Text>N-{usersStore.last_order_id}</Text>
             </View>   
                <View style={styles.following}>
                    <View style={styles.followingHeader}>
                        {
                            status == "performer_lookup" || status == "performer_found"   ? 
                            <Text allowFontScaling={false} style={styles.title}>
                                   Заказ создан
                                </Text> :  
                            status == "pickuped" ? 
                                <Text allowFontScaling={false} style={styles.title}>
                                    Курьер в пути
                                </Text> :  
                            status=="delivered_finish" ? 
                                <Text allowFontScaling={false} style={styles.title}>
                                    Заказ доставлен
                                </Text> : 
                                <Text allowFontScaling={false} style={styles.title}>
                                    Заказ отсутсвтует
                                </Text> 
                        }
                        {
                            status == "performer_lookup" || status == "performer_found"? 
                                <Text allowFontScaling={false} style={styles.subtitle}>
                                    Скоро мы начнем его готовить
                                </Text> :  
                            status == "pickuped" ? 
                                <Text allowFontScaling={false} style={styles.subtitle}>
                                    Курьер забрал ваш заказ
                                </Text> :  
                            status=="delivered_finish" ? 
                                <Text allowFontScaling={false} style={styles.subtitle}>
                                    Приятного чаепития
                                </Text> : 
                                <Text allowFontScaling={false} style={styles.subtitle}>
                                    Заказ отсутсвтует
                                </Text> 

                        }
                    </View>
                    <View style={[styles.followingTools, {     
                            transform:[{ scaleX: 1.2 },{scaleY:1.2}]                          
                            }]}>
                        <DeliveryServices step={
                            status == "performer_lookup" || status == "performer_found" ? 0 :  status == "pickuped" ? 1 : status=="delivered_finish" ? 2 : 0
                        } />
                    </View>
                    {/* <TouchableOpacity style={styles.btnChat}>
                        <Text allowFontScaling={false} style={styles.btnChatTxt}>
                            Чат поддержки
                        </Text>
                    </TouchableOpacity> */}
                </View>
        </View>
    )
}
const styles = StyleSheet.create({
    title: {
        fontFamily: "SF Pro Display",
        fontSize: 20,
        fontWeight: "bold",
        color: "#000000",
        marginVertical: 7
    },
    subtitle: {
        fontFamily: "SF Pro Display",
        fontSize: 14,
        fontWeight: "500",
        color: Colors.gray
    },
    followingHeader: {
        alignSelf: "center",
        alignItems: "center",
        paddingVertical: 20,
        width:"85%",
        paddingBottom:40,
        borderBottomColor:"rgba(152,160,169,0.3)",
        // borderTopColor: Colors.gray,
        // borderTopWidth: .5,
        borderBottomWidth: 1
    },
    btnChatTxt: {
        fontFamily: "SF Pro Display",
        fontSize: 15,
        fontWeight: "bold",
        color: Colors.gray
    },
    btnChat: {
        height: 50,
        width: 311,
        borderRadius: 100,
        borderWidth: 2,
        borderColor: Colors.gray,
        justifyContent: "center",
        alignItems: "center",
        marginVertical: 20,
        alignSelf: "center"
    },
    following: {
        position: "absolute",
        bottom: 0,
        // zIndex:199,
        height: 282,
        width: Dimensions.get("screen").width,
        flexDirection: "column",
        justifyContent: "center",
        backgroundColor:Colors.white,
    },
    followingTools: {
     width:"100%",
     alignItems:"center",
     paddingTop:30,
     marginLeft:"-1.75%",
     paddingBottom:40
    },
    map: {
        // flex: 1,
        position:"absolute",
        top:0,
        left:0,
        width:Dimensions.get("window").width,
        height:Dimensions.get("window").height
    },
    Orders: {
        flex: 1,
        alignItems: "center",
        backgroundColor: "#fff"
    },
    scroll: {
        height: Dimensions.get("screen").height
    },
    contentContainerStyle: {
        //flex: 1,
        alignItems: "center",
        backgroundColor: "#fff",
        //justifyContent:"center"
    },
    scrollcontent: {
        //width: Dimensions.get("screen").width,
        height: 188
    },
})
export default OrderFollow
