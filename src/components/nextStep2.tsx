import React from 'react'
import { View, Text, StyleSheet, TouchableOpacity, TouchableOpacityProps, Dimensions } from 'react-native'
// import { TouchableOpacity } from 'react-native';
import Svg, { Path, Rect, SvgProps } from 'react-native-svg';
import { useStores } from '../models/rootStore';
import { checkDevice, Colors, formatter, IOClientPublic } from '../tools';

interface Props {
    navigation?: any,
    setOpenNEXT: React.Dispatch<React.SetStateAction<boolean>>,
    payload?:any,
    checkout?:any
}

function NextStepIcon(props: TouchableOpacityProps) {
    return (
        <TouchableOpacity {...props}>
            <Svg
                width={140}
                height={40}
                fill="none"
                //   xmlns="http://www.w3.org/2000/svg"
                // {...props}
            >
                <Rect width={140} height={40} rx={20} fill="#4390E6" />
                <Path
                    d="M45.506 18.855v-4.424h-2.688V25h2.688v-4.116h.367L49.103 25h3.164l-4.16-5.369 3.94-5.2H49.16l-3.303 4.424h-.352zm8.57 9.111c2.336 0 3.523-.805 4.219-2.98l2.622-8.138h-2.74l-1.457 5.977h-.14l-1.457-5.977H52.26l2.783 8.218-.037.227c-.088.483-.578.71-1.42.71-.037 0-.418-.007-.455-.014v1.97c.037.007.908.007.945.007zM67.45 25h2.593v-8.152h-7.91V25h2.593v-6.233h2.724V25zm6.988 0l2.849-4.695h.14V25h2.533v-8.152h-2.534l-2.849 4.607h-.14v-4.607h-2.54V25h2.54zm14.048-8.152H81.22v1.92h2.337V25h2.593v-6.233h2.336v-1.919zm4.959 4.138c.688 0 1.142.425 1.142 1.048 0 .615-.446 1.047-1.142 1.047h-1.113v-2.095h1.113zM89.739 25h4.218c1.956 0 3.201-1.15 3.201-2.952 0-1.801-1.245-2.951-3.2-2.951h-1.626v-2.249h-2.593V25z"
                    fill="#fff"
                />
            </Svg>
        </TouchableOpacity>
    );
}

function BasketIcon(props: SvgProps) {
    return (
        <Svg
            width={24}
            height={24}
            fill="none"
            {...props}
        >
            <Path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M7.25 7.25v-.12a4.75 4.75 0 119.5 0v.12h1.501c.571 0 1.056.419 1.14.984l.218 1.493c.43 2.938.43 5.924 0 8.862a3.135 3.135 0 01-2.779 2.664l-.629.065c-2.793.29-5.609.29-8.402 0l-.629-.065a3.135 3.135 0 01-2.779-2.664 30.565 30.565 0 010-8.862l.219-1.493a1.151 1.151 0 011.139-.984H7.25zm3.94-3.267a3.25 3.25 0 014.06 3.147v.12h-6.5v-.12a3.25 3.25 0 012.44-3.147zM7.25 8.75V11a.75.75 0 001.5 0V8.75h6.5V11a.75.75 0 001.5 0V8.75h1.2l.175 1.194c.409 2.794.409 5.633 0 8.428a1.635 1.635 0 01-1.45 1.39l-.629.064c-2.69.28-5.402.28-8.092 0l-.63-.065a1.635 1.635 0 01-1.449-1.39 29.067 29.067 0 010-8.427L6.05 8.75h1.2z"
                fill="#13202F"
            />
        </Svg>
    );
}

const NextStep2 = ({ checkout , payload,navigation, setOpenNEXT }: Props) => {
    const stores = useStores();
    const checkThen = (fn:()=>any)=>{
        const { phone, fingerPrint } = stores.usersStore
        if(!phone || !fingerPrint){
            navigation.navigate("Registration")
        } else {
            IOClientPublic().emit(
                'call',
                'user.check',
                {phone: phone, FP: fingerPrint},
                (err: any, res: any) => {
                   console.log("err , res : ",err, res);
                  
                  if (err) {
                    navigation.navigate("Registration")
                  } else {
                    // res?.success ? console.log("res:", res): console.log("res:", res,{ phone: usersStore.phone, FP: usersStore.fingerPrint });
                    if (res?.success) {
                      fn();
                    } else {
                        navigation.navigate("Regup")
                    }
                  }
                },
              );
        }
    }
    return (
        <TouchableOpacity 
        // onPress={()=>checkout()} 
        style={styles.nextstep}>
            <BasketIcon style={{
                marginHorizontal: 10
            }} />
            <Text  allowFontScaling={false} style={{
                flex: .95,
                fontFamily:"SF Pro Display"
            }}>{formatter.format(payload?.total)}{/* <Text style={styles.deliveryTime}>{"/ "+payload?.duration}</Text> */}</Text>
            <NextStepIcon onPress={() =>{
               checkThen(()=>setOpenNEXT(true))
            }} />
        </TouchableOpacity>
    )
}
const styles = StyleSheet.create({
    deliveryTime:{
        fontFamily:"SF Pro Display",
        fontSize:15,
        color:Colors.gray
     },
    nextstep: {
        marginVertical: 20,
        width: Dimensions.get("screen").width-10,
        height: 50,
        borderRadius: 100,
        shadowColor: "#000",
        shadowOpacity: .2,
        shadowOffset: {
            width: 0,
            height: 0
        },
        elevation:10,
        shadowRadius:1,
        backgroundColor: "#fff",
        flexDirection: "row",
        alignItems: "center"
    },
    price: {

    },
    icon: {

    }
})
export default NextStep2
