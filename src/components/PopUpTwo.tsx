import React, { useEffect, useState } from 'react'
import { View, Text, StyleSheet, Dimensions, Alert } from 'react-native'
import { TouchableOpacity } from 'react-native'
import { Colors, UNITS } from '../tools'
// import ASDK, { ASDKDesignConfiguration } from 'rn-asdk-tinkoff'
import { useStores } from '../models/rootStore'
import { onSnapshot } from 'mobx-state-tree'
import CloseIcon from './buttons/CloseIcon'
interface Props {
  setOpenNEXT: React.Dispatch<React.SetStateAction<boolean>>,
  nav: any,
  payload?: any
}

interface DeliveryItemProps {
  title: string,
  time: string,
  price: string
}
const DeliveryItem = ({ title, time, price }: DeliveryItemProps) => {
  return (
    <View style={styles.deliveryItem}>
      <Text allowFontScaling={false} style={styles.deliveryItemtext}>
        {title} / {time}
      </Text>
      <Text allowFontScaling={false} style={styles.deliveryItemprice}>
        {price + UNITS.rub}
      </Text>
    </View>
  )
}
const PopUpTwo = ({ setOpenNEXT, nav, payload }: Props) => {

  const [applePayAvailable, setApplePayAvailable] = useState(false)
  const { usersStore, ordersStore } = useStores()
  const [discription, setDiscrection] = useState("")
  const [receiptData, setReceiptData] = useState([])

  useEffect(() => {
    (async () => {
      // setApplePayAvailable(
      //   await Tinkoff.isApplePayAvailable()
      // )
    })()
    setDiscrection(payload.orders?.map((e: any) => e.name).reduce((a: string, b: string) => {
      return a + " | " + b
    }))
    // setReceiptData(
    //   ordersStore.list?.map(e=>e={
    //     Name:e.name,
    //     Price:Number(e.price.replace(/\d/g,'')),
    //     Quantity:e.count
    //     Amount:e.count
    //     Tax:"vat10"
    //   }) 
    // )
    let dispatch = onSnapshot(ordersStore, (snap) => {
      setDiscrection(snap.list?.map((e: any) => e.name).reduce((a: string, b: string) => {
        return a + " | " + b
      }))
    })
    return dispatch()
  }, [])
  // const Tinkoff = new ASDK({
  //   terminal: "1631528588262",
  //   password: "hm7cwakwf8012fmf",
  //   test: true,
  //   publicKey: "MIIBIjANBgkqhkiG9w0BAQEFAATCAQ8AMIIBCgKCAQEAqBiorLS9OrFPezixO5lSsF+HiZPFQWDO7x8gBJp4m86Wwz7ePNE8ZV4sUAZBqphdqSpXkybM4CJwxdj5R5q9+RHsb1dbMjThTXniwPpJdw4WKqG5/cLDrPGJY9NnPifBhA/MthASzoB+60+jCwkFmf8xEE9rZdoJUc2p9FL4wxKQPOuxCqL2iWOxAO8pxJBAxFojioVu422RWaQvoOMuZzhqUEpxA9T62lN8t3jj9QfHXaL4Ht8kRaa2JlaURtPJB5iBM+4pBDnqObNS5NFcXOxloZX4+M8zXaFh70jqWfiCzjyhaFg3rTPE2ClseOdS7DLwfB2kNP3K0GuPuLzsMwIDAQAB",
  //   appleMerchantId: "merchant.com.pimstea",
  //   enableCardScanner: true,
  //   design: {
  //     payButtonTitle: "Подтвердить"
  //   } as ASDKDesignConfiguration
  // });
  const pay = (Options: any) => {
    if (Options[0]) {
      return payApplePay
    } else {
      return payCard
    }
  }
  const payCard = async () => {
    try {
      // const res = await Tinkoff.payWithCard({
      //   orderId: payload?.orderid,
      //   amount: Number(payload?.total),
      //   title: "PIMSTEA: " + payload?.orderid,
      //   description: "Описание: " + discription,
      //   receiptData: receiptData,
      //   // for marketplace only
      //   // shops: [{
      //   // 	ShopCode: "100",
      //   // 	Amount: 1000,
      //   // 	Fee: 100,
      //   // }]
      // });
      // console.log({orderId: payload?.orderid,
      //   amount: Number(payload?.total),
      //   title: "PIMSTEA: "+payload?.orderid,
      //   description: "Описание: "+discription,
      //   customerKey: usersStore.fingerPrint || ""}, res);

      // if (res) {
      //   Alert.alert("Оплата", "Успех!");
      //   nav.navigate("OrderFollow", { orderid: payload?.orderid })
      // } else {
      //   Alert.alert("Оплата", "Отмена")
      // }
    } catch (error: any) {
      Alert.alert("Ошибка оплаты", error?.message);
    }
  }

  const payApplePay = async () => {
    try {
      // const res = await Tinkoff.payWithApplePay({
      //   appleMerchantId: "merchant.com.pimstea",
      //   orderId: payload?.orderid.replace(),
      //   amount: Number(payload?.total),
      //   description: "Описание: " + discription,
      //   receiptData: receiptData
      // });
      // if (res) {
      //   Alert.alert("Оплата", "Успех!");
      //   nav.navigate("OrderFollow", { orderid: payload?.orderid })
      // } else {
      //   Alert.alert("Оплата", "Отмена")

      // }
    } catch (error: any) {
      Alert.alert("Ошибка оплаты", error?.message);
    }
  }
  // useEffect(()=>{
  //     console.log(NativeModules)
  // }, [])
  // const openADD = async () => {
  //    try{
  //     const paymet = await NativeModules?.RNTinkoffAsdk.Pay({
  //         OrderID: "0912309",                      // ID заказа в вашей системе
  //         Amount: 32345,                     // сумма для оплаты (в копейках)
  //         PaymentName: "НАЗВАНИЕ ПЛАТЕЖА",   // название платежа, видимое пользователю
  //         PaymentDesc: "ОПИСАНИЕ ПЛАТЕЖА",   // описание платежа, видимое пользователю
  //         Email: "testCustomerKey1@gmail.com",
  //         CustomerKey: "testCustomerKey1@gmail.com",
  //         IsRecurrent: false,                // флаг определяющий является ли платеж рекуррентным [1]
  //         UseSafeKeyboard: true,             // флаг использования безопасной клавиатуры [2]
  //         Taxation: "usn_income",
  //       })
  //         console.warn(paymet);
  //    } catch(error){
  //     console.warn(error);

  //    }


  //   }
  const OpenNEXT = () => {
    setOpenNEXT(false)
  }

  return (
    <View style={styles.wrapper} >
      <View style={styles.pop}>
        <Text allowFontScaling={false} style={styles.title}>
          Условия доставки
        </Text>
        <CloseIcon style={{
          position: "absolute",
          top: 0,
          right: 0,
        }}
          onPress={OpenNEXT}
        />
        <Text allowFontScaling={false} style={styles.subtitle}>
          Курьер приедет за 20-30 мин.
          Можно выбрать разную скорость доставки.
        </Text>
        <View style={styles.delivery}>
          <DeliveryItem time={payload?.duration} title={'Доставка курьером'} price={payload?.total} />
        </View>
        <TouchableOpacity onPress={() => {
          pay(payload?.option)().then(() => {
            setOpenNEXT(false);
          }).catch((eer) => console.log(eer))
        }} style={styles.NEXT}>
          <Text allowFontScaling={false} style={styles.NEXTtxt}>
            Все понятно
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}
const styles = StyleSheet.create({
  deliveryItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginHorizontal: 10,
    alignItems: "center",
    borderBottomColor: Colors.gray,
    borderTopColor: Colors.gray,
    borderTopWidth: .5,
    borderBottomWidth: .5,
    paddingHorizontal: 5,
    paddingVertical: 12
  },
  deliveryItemtext: {
    fontFamily: "SF Pro Text",
    fontSize: 13,
    fontWeight: "300"
  },
  deliveryItemprice: {
    fontFamily: "SF Pro Text",
    fontSize: 15,
    fontWeight: "bold"
  },
  delivery: {
    marginHorizontal: 20,
    marginVertical: 40
  },
  title: {
    fontFamily: 'SF Pro Display',
    fontSize: 21,
    fontWeight: "bold",
    // textAlign: "center",
    color: Colors.darkBlue,
    marginTop: 20,
    marginHorizontal: 30,
  },
  subtitle: {
    fontFamily: 'SF Pro Display',
    fontSize: 13,
    marginVertical: 5,
    fontWeight: "300",
    textAlign: "left",
    color: Colors.gray,
    marginHorizontal: 30,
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
  NEXT: {
    width: 253,
    height: 50,
    borderRadius: 100,
    borderWidth: 2,
    borderColor: Colors.biskyBlue,
    backgroundColor: Colors.biskyBlue,
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    marginVertical: 5
  },
  NEXTtxt: {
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
    height: 346,
    width: Dimensions.get("screen").width - 20,
    borderRadius: 24,
    backgroundColor: "#fff",
    // justifyContent: "center",
    // alignItems: "center",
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
export default PopUpTwo
