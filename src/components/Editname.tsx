import React, { useState } from 'react'
import { View, Text, StyleSheet, Dimensions, TextInput, KeyboardAvoidingView, Alert } from 'react-native'
import { TouchableOpacity } from 'react-native'
import Animated from 'react-native-reanimated'
import { useStores } from '../models/rootStore'
import { Colors, IOClientPrivate } from '../tools'

interface Props {
    setEditnamestate: React.Dispatch<React.SetStateAction<boolean>>
}

const EditName = ({ setEditnamestate }: Props) => {
    const { usersStore } = useStores()
    const [username, setUsername] = useState<string>(usersStore.name as any)
    const editName = () => {
        // console.log(username);
        
        let payload = {
            phone:usersStore.phone,
            username:username || usersStore.name,
            address:usersStore.address
        }
        IOClientPrivate(usersStore.fingerPrint, usersStore.phone as string)
        .emit("call", "profile.edit", payload, (err: any, res: any) => {
          if(res.status) {
            usersStore.setName(username)
            setEditnamestate(false)
          };
          if(err) Alert.alert("username update error!")
        })
    }
    return (
        <View style={styles.wrapper}>
             <KeyboardAvoidingView collapsable={true} style={{
                  position:"absolute",
                }} 
                enabled={true}
                behavior={"position"} >
            <Animated.View style={styles.pop}>
                <Text allowFontScaling={false} style={styles.title}>
                    Измените свое имя пользователя
                </Text>
                <Text allowFontScaling={false} style={styles.subtitle}>
                    без символов
                </Text>
                <TextInput
                    allowFontScaling={false}
                    placeholderTextColor={Colors.darkBlue}
                    style={styles.input2}
                    onChange={(d) => setUsername(String(d.nativeEvent.text).replace(/[^a-zA-Z0-9]/g, ""))} placeholder={"имя пользователя"} value={username} />
                <View style={styles.btngroup}>
                    <TouchableOpacity style={styles.annule} onPress={() => setEditnamestate(false)}>
                        <Text allowFontScaling={false} style={styles.annuletxt}>
                            Отмена
                        </Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={editName} style={styles.delete}>
                        <Text allowFontScaling={false} style={styles.deletetxt}>
                            Применять
                        </Text>
                    </TouchableOpacity>
                </View>
            </Animated.View>
            </KeyboardAvoidingView>
        </View>
    )
}
const styles = StyleSheet.create({
    input2: {
        width: Dimensions.get("screen").width * .7,
        height: 50,
        borderRadius: 70,
        backgroundColor: "#ffffff",
        borderColor: "#B3C6D6",
        color: Colors.darkBlue,
        paddingRight: 15,
        paddingLeft: 40,
        borderWidth: 1,
        overflow: "hidden",
        marginVertical: 5,
        alignSelf: "center"
    },
    title: {
        fontFamily: 'SF Pro Display',
        fontSize: 21,
        fontWeight: "bold",
        textAlign: "center",
        color: Colors.darkBlue,
        marginTop: 20
    },
    subtitle: {
        fontFamily: 'SF Pro Display',
        fontSize: 13,
        marginVertical: 5,
        fontWeight: "300",
        textAlign: "center",
        color: Colors.gray
    },
    btngroup: {
        width: 317,
        marginVertical: 20,
        flexDirection: "row",
        justifyContent: "space-around"
    },
    annule: {
        width: 122.5,
        height: 50,
        borderRadius: 100,
        borderWidth: 2,
        borderColor: Colors.gray,
        justifyContent: "center",
        alignItems: "center"
    },
    annuletxt: {
        fontFamily: 'SF Pro Display',
        fontSize: 15,
        fontWeight: "bold",
        // textAlign: "center",
        color: Colors.gray,
        // textAlignVertical:"center"
    },
    delete: {
        width: 122.5,
        height: 50,
        borderRadius: 100,
        borderWidth: 2,
        borderColor: Colors.darkBlue,
        backgroundColor: Colors.darkBlue,
        justifyContent: "center",
        alignItems: "center"
    },
    deletetxt: {
        fontFamily: 'SF Pro Display',
        fontSize: 15,
        fontWeight: "bold",
        textAlign: "center",
        color: Colors.white
    },
    wrapper: {
        position: "absolute",
        top: 0,
        left: 0,
        width: Dimensions.get("screen").width,
        height: Dimensions.get("screen").height,
        backgroundColor: "#44444450",
        justifyContent: "center",
        alignItems: "center"
    },
    pop: {
        height: Dimensions.get("screen").height * .3,
        width: Dimensions.get("screen").width - 20,
        borderRadius: 24,
        backgroundColor: "#fff",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        shadowOffset: {
            width: .1,
            height: .1
        },
        shadowColor: "#44444430",
        shadowOpacity: .2,
        shadowRadius: 100
    }
})
export default EditName
