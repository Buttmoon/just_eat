import React, { useState } from 'react'
import { View, Text, Image, TouchableOpacity, StyleSheet, ImageURISource, TouchableOpacityProps, Dimensions, Switch } from 'react-native'
import Svg, { Path, Rect } from 'react-native-svg'

interface Props {
    uri?: ImageURISource,
    name?: string,
    count?: number,
    price?: string
}
const Minus = (props: TouchableOpacityProps) => (
    <TouchableOpacity {...props}>
        <Svg width="32" height="32" viewBox="0 0 32 32" fill="none">
            <Rect width="32" height="32" rx="16" fill="white" />
            <Path fill-rule="evenodd" clip-rule="evenodd" d="M11 15.25C10.5858 15.25 10.25 15.5858 10.25 16C10.25 16.4142 10.5858 16.75 11 16.75C19.2366 16.75 12.7634 16.75 21 16.75C21.4142 16.75 21.75 16.4142 21.75 16C21.75 15.5858 21.4142 15.25 21 15.25C12.9522 15.25 19.0478 15.25 11 15.25Z" fill="#98A0A9" />
            <Rect x="0.5" y="0.5" width="31" height="31" rx="15.5" stroke="#98A0A9" stroke-opacity="0.3" />
        </Svg>
    </TouchableOpacity>
)
const Plus = (props: TouchableOpacityProps) => (
    <TouchableOpacity {...props}>
        <Svg width="32" height="32" viewBox="0 0 32 32" fill="none">
            <Rect width="32" height="32" rx="16" fill="white" />
            <Path fill-rule="evenodd" clip-rule="evenodd" d="M16.75 11C16.75 10.5858 16.4142 10.25 16 10.25C15.5858 10.25 15.25 10.5858 15.25 11V15.25H11C10.5858 15.25 10.25 15.5858 10.25 16C10.25 16.4142 10.5858 16.75 11 16.75H15.25V21C15.25 21.4142 15.5858 21.75 16 21.75C16.4142 21.75 16.75 21.4142 16.75 21V16.75H21C21.4142 16.75 21.75 16.4142 21.75 16C21.75 15.5858 21.4142 15.25 21 15.25H16.75V11Z" fill="black" />
            <Rect x="0.5" y="0.5" width="31" height="31" rx="15.5" stroke="#98A0A9" stroke-opacity="0.3" />
        </Svg>
    </TouchableOpacity>
)
const OrderProps = ({
    uri,
    name,
    count,
    price
}: Props) => {
    const [isDelEnabled, setIsDelEnabled] = useState(false);
    const toggleSwitch = () => setIsDelEnabled(previousState => !previousState);
    const [num, setNum] = useState(Number(1));
    return (
        <View style={styles.order}>
            <Svg style={{
                alignSelf:"center",
                // flex: 2,
                marginLeft:10
            }} width="36" height="36" viewBox="0 0 36 36" fill="none">
                <Rect width="36" height="36" rx="18" fill="#F1F6FA" />
                <Path fill-rule="evenodd" clip-rule="evenodd" d="M15.1791 26.8155C14.77 27.2247 14.215 27.4545 13.6364 27.4545C13.0577 27.4545 12.5028 27.2247 12.0936 26.8155C11.6844 26.4063 11.4545 25.8514 11.4545 25.2727V18.6018C11.0293 18.4515 10.661 18.173 10.4006 17.8047C10.1401 17.4365 10.0001 16.9965 10 16.5455V10.7273C10 10.5344 10.0766 10.3494 10.213 10.213C10.3494 10.0766 10.5344 10 10.7273 10C10.9202 10 11.1051 10.0766 11.2415 10.213C11.3779 10.3494 11.4545 10.5344 11.4545 10.7273V14.3636H12.9091V10.7273C12.9091 10.5344 12.9857 10.3494 13.1221 10.213C13.2585 10.0766 13.4435 10 13.6364 10C13.8292 10 14.0142 10.0766 14.1506 10.213C14.287 10.3494 14.3636 10.5344 14.3636 10.7273V14.3636H15.8182V10.7273C15.8182 10.5344 15.8948 10.3494 16.0312 10.213C16.1676 10.0766 16.3526 10 16.5455 10C16.7383 10 16.9233 10.0766 17.0597 10.213C17.1961 10.3494 17.2727 10.5344 17.2727 10.7273V16.5455C17.2726 16.9965 17.1326 17.4365 16.8722 17.8047C16.6117 18.173 16.2435 18.4515 15.8182 18.6018V25.2727C15.8182 25.8514 15.5883 26.4063 15.1791 26.8155ZM15.8182 16.5455V15.8182H11.4545V16.5455C11.4545 16.7383 11.5312 16.9233 11.6676 17.0597C11.8039 17.1961 11.9889 17.2727 12.1818 17.2727C12.3747 17.2727 12.5597 17.3494 12.6961 17.4857C12.8325 17.6221 12.9091 17.8071 12.9091 18V25.2727C12.9091 25.4656 12.9857 25.6506 13.1221 25.787C13.2585 25.9234 13.4435 26 13.6364 26C13.8292 26 14.0142 25.9234 14.1506 25.787C14.287 25.6506 14.3636 25.4656 14.3636 25.2727V18C14.3636 17.8071 14.4403 17.6221 14.5767 17.4857C14.713 17.3494 14.898 17.2727 15.0909 17.2727C15.2838 17.2727 15.4688 17.1961 15.6052 17.0597C15.7416 16.9233 15.8182 16.7383 15.8182 16.5455ZM21.6364 27.4545C21.5145 27.4541 21.3929 27.4438 21.2727 27.4236C20.7556 27.3217 20.2906 27.0418 19.9584 26.6325C19.6263 26.2233 19.448 25.7107 19.4545 25.1836V11.4545C19.4545 11.0688 19.6078 10.6988 19.8806 10.426C20.1534 10.1532 20.5233 10 20.9091 10H22.3636C23.3281 10 24.253 10.3831 24.9349 11.0651C25.6169 11.747 26 12.6719 26 13.6364V17.2727C25.9993 17.9787 25.7924 18.6691 25.4048 19.2592C25.0172 19.8493 24.4658 20.3134 23.8182 20.5945V25.2727C23.8182 25.8514 23.5883 26.4063 23.1791 26.8155C22.77 27.2247 22.215 27.4545 21.6364 27.4545ZM22.3636 11.4545H20.9091V25.1836C20.9017 25.3663 20.9573 25.546 21.0665 25.6926C21.1757 25.8392 21.332 25.9438 21.5091 25.9891C21.6138 26.0077 21.7212 26.0031 21.8239 25.9757C21.9267 25.9483 22.0221 25.8987 22.1036 25.8304C22.1851 25.7621 22.2506 25.6768 22.2955 25.5804C22.3404 25.4841 22.3637 25.379 22.3636 25.2727V20.08C22.3634 19.9185 22.4168 19.7616 22.5156 19.6339C22.6143 19.5061 22.7528 19.4149 22.9091 19.3745C23.3757 19.2541 23.7892 18.9826 24.0852 18.6023C24.3813 18.2221 24.5431 17.7546 24.5455 17.2727V13.6364C24.5455 13.0577 24.3156 12.5028 23.9064 12.0936C23.4972 11.6844 22.9423 11.4545 22.3636 11.4545Z" fill="black" />
            </Svg>
            <View style={styles.info}>
                <Text allowFontScaling={false} style={styles.name}>
                Приборы
                </Text>
            </View>
            <Switch
                    style={styles.switch}
                    shouldRasterizeIOS={true}
                    trackColor={{ false: "#f4f3f4", true: "#009908" }}
                    thumbColor={isDelEnabled ? "#f4f3f4" : "#ffffff"}
                    ios_backgroundColor="#c2c2c2"
                    onValueChange={toggleSwitch}
                    // hitSlop={{top:10, bottom:0, left:10, right:0}}
                    value={isDelEnabled}
                />
            <View style={styles.counter}>
                <Minus onPress={() => {
                    if (num > 1) {
                        setNum(num - 1)
                    } else {
                        setNum(num)
                    }
                }} />
                <Text allowFontScaling={false} style={styles.num}>
                    {num}
                </Text>
                <Plus onPress={() => {
                    if (num < 100) {
                        setNum(num + 1)
                    } else {
                        setNum(num)
                    }
                }} />
            </View>
        </View>
    )
}
const styles = StyleSheet.create({
    switch:{
        transform: [{ scaleX: .6 }, { scaleY: .6 }],
        marginHorizontal: 10,
        alignSelf:"center",
        // justifyContent:"flex-start",
        flex: 1,
        maxWidth:50
    },
    order: {
        width: Dimensions.get("screen").width - 20,
        height: 70,
        flexDirection: "row",
        justifyContent:"flex-start",
        marginHorizontal: 10,
        borderBottomWidth:.7,
        borderColor:"#98a0a989",
        borderTopWidth:.7,
        marginVertical:10
    },
    num: {
        fontFamily: "SF Pro Text",
        fontSize: 15,
        fontWeight: "bold",
        width: 30,
        textAlign: "center"
    },
    counter: {
        width: 104,
        height: 32,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "flex-end",
        alignSelf: "center",
        flex:2,
        marginRight:10
    },
    price: {
        fontFamily: "SF Pro Text",
        fontSize: 15,
        fontWeight: "bold",
        marginVertical: 10
    },
    name: {
        fontFamily: "SF Pro Text",
        fontSize: 15,
    },
    info: {
          maxWidth:75,
        //   height:37,
        flexDirection: "column",
        flex: 1,
        alignSelf: "center",
        marginHorizontal: 5
    },
    image: {
        width: 80,
        height: 80,
        flex: 1.1,
        borderRadius: 8,
        // marginHorizontal:10,
        alignSelf: "center",
        justifyContent: "center",
        backgroundColor: "#F1F3F6"
    }
})
export default OrderProps
