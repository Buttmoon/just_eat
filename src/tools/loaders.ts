import { assertTSExpressionWithTypeArguments } from "@babel/types";
import Geolocation from "@react-native-community/geolocation";
import { Alert } from "react-native";
import io from "socket.io-client"
import { API_SOCKET_IO_URL, DEV_API_SOCKET_IO_URL } from ".";
import { AddressType } from "../models/Address/Address";
import { TypeFavs } from "../models/Favs/favs";
import { RootStore } from "../models/rootStore";
export const IOClientPublic = () => io(`${API_SOCKET_IO_URL}/login`);
export const IOClientPrivate = (fingerPrint: string | null, phone: string) => io(`${API_SOCKET_IO_URL}/client`, {
  query: {
    device: fingerPrint || null,
    phone: phone
  }
})
export const aIOClientPublic = async () => io(`${API_SOCKET_IO_URL}/login`);
export const aIOClientPrivate = async (fingerPrint: string | null, phone: string) => io(`${API_SOCKET_IO_URL}/client`, {
  query: {
    device: fingerPrint || null,
    phone: phone
  }
})
export const DEVIOClientPublic = () => io(`${DEV_API_SOCKET_IO_URL}/login`);
export const DEVIOClientPrivate = (fingerPrint: string | null, phone: string) => io(`${DEV_API_SOCKET_IO_URL}/client`, {
  query: {
    device: fingerPrint || null,
    phone: phone
  }
})

export class LoadData {
  private public_client: SocketIOClient.Socket;
  private private_client: SocketIOClient.Socket;
  public isPrivateConnected :boolean = false;
  public isPublicConnected:boolean = false;
  // private dev_public_client: SocketIOClient.Socket;
  // private dev_private_client: SocketIOClient.Socket;
  private phone:string;
  private Stores: RootStore;
  private storeid: any;
  private fingerprint:string;
  constructor(stores: any) {
    this.Stores = stores;
    this.storeid = stores?.usersStore.store_id;
    this.fingerprint = stores?.usersStore.fingerPrint;
    this.phone = stores?.usersStore.phone;
    // this.dev_private_client = DEVIOClientPrivate(stores?.usersStore.fingerPrint, stores?.usersStore.phone);
    // this.dev_public_client = DEVIOClientPublic();
    this.private_client = IOClientPrivate(stores?.usersStore.fingerPrint, stores?.usersStore.phone);
    this.public_client = IOClientPublic();
    let vm = this;
    this.public_client.on("connect",()=>{
      vm.isPublicConnected = true;
    })
    this.private_client.on("connect", ()=>{
      vm.isPrivateConnected = true;
    })
  }
  public async reconnect(stores:any){
    this.Stores = stores;
    this.storeid = stores?.usersStore.store_id;
    // this.dev_private_client = DEVIOClientPrivate(stores?.usersStore.fingerPrint, stores?.usersStore.phone);
    // this.dev_public_client = DEVIOClientPublic();
    this.private_client = await aIOClientPrivate(stores?.usersStore.fingerPrint, stores?.usersStore.phone);
    this.public_client = await aIOClientPublic();
  }
  private async loadCards() {
    this.private_client.emit("call", "cards.list", { storeid: this.storeid || 0 }, (err: any, res: any) => {
      let Cards = { list: res?.result.map((e: any) => e = { id: e.id, product_id: e?.product_id, img: e.img, name: e.name, tags: e.tags, prices: e.prices, oldprices: e.oldprices }) } as any;
      if (res?.result) this.Stores?.cardsStore.setCards(Cards);
    })
  }
  private async loadDelivery() {
    Geolocation.getCurrentPosition((info: any) => {
      this.private_client.emit("call", "delivery.calculate", { storeid: this.storeid || 0, coords: info?.coords }, (err: any, res: any) => {
        if (res?.result) {
          this.Stores?.ConfigsStore.setDelivery(res.result.list);
          /*setlistDelivery(res.result.list) */
          this.Stores?.ConfigsStore.setAddress(res.result.address)
        }
        /* console.log("delivery.calculate:", err, res); */
      })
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
  private LoadAddresses(){
      return new Promise((resolve, reject)=>{
        try { 
          // demo data only 
         // let demo = require("../models/Address/demodata.json")
          //let _Addresses = this.Stores.AddressStore.ListAddress() as Array<AddressType>
         // this.Stores?.AddressStore.pushAllAddress(demo);
          resolve("ok")
        } catch (error) {
          reject(error)
        }
      })
  }
  private LoadShops(){
    return new Promise((resolve, reject)=>{
      try { 
        // demo data only 
        let demo = require("../models/shops/locations.json")
        // let _Addresses = this.Stores.AddressStore.ListAddress() as Array<AddressType>
        this.Stores?.ShopsStore.pushAllShops(demo);
        resolve("ok")
      } catch (error) {
        reject(error)
      }
    })
}
  public getAddress(coords:any){
    // console.log(coords, this.storeid, this.private_client.connected);
    return new Promise((resolve,reject)=>this.private_client.emit("call", "delivery.address", { storeid: this.storeid || 0, coords: coords }, (err: any, res: any) => {
      if(res?.status) resolve(res);
      reject(err)
    })
    )}
  private async loadtags(){
    this.private_client.emit("call", "tags.list", { storeid: this.storeid || 0 }, (err: any, res: any) => {
      try {
          if (res?.result){
              let Tags: any = { list: res.result } as any;
              this.Stores?.tagsStore.setTags(Tags);
          } 
      } catch (error) {
          console.warn(error);
      }
  })
  }
/*   private async loadFavs() {
    this.private_client.emit("call", "favs.list", { storeid: this.storeid || 0 }, (err: any, res: any) => {
      let favs: TypeFavs = { list: res.result[0].map((e: any) => e = { id: e.id, product_id: e.product_id || 7, img: e.uri }), store_id: res.result[0][0].store_id as string } as any;
      if (res.status) this.Stores?.favsStore.setFavs(favs);
    })
  } */
  private async loadAddons() {
    this.private_client.emit("call", "addons.list", { storeid: this.storeid || 0 }, (err: any, res: any) => {
      let Cards = { list: res?.result.map((e: any) => e = { id: e?.id, product_id: e?.product_id, img: e?.uri, name: e?.name, price: e?.price }) } as any;
      if (res?.result) this.Stores?.AddonsStore.setAddon(Cards);
      // console.log("addons.list:", err, res, Cards);
    })
  }
  private async loadcatalogs (){
    this.private_client.emit("call", "catalogs.list", { storeid: this.storeid || 0 }, (err: any, res: any) => {
      console.log(this.private_client)
      console.log(this.private_client)
      console.log(this.private_client)
      console.log(this.private_client)
      let _catalogs = { list: res?.result.map((e:any)=>e={id:e.id, name:e.name,products: e.products , stores_ids:e.stores_ids}) } as any;
      // console.log("catalogs.list:", err, res);
      if (res?.result) this.Stores?.catalogsStore.setCatalogs(_catalogs);
  })
  }
  private async loadbanners(){
    this.private_client.emit("call", "banners.list", { storeid: this.storeid || 0 }, (err: any, res: any) => {
      // console.log("banners.list:", err, res);
     try {
      if (res?.result){
          let _banners = {list:res?.result["h_220-w_375"]} as any;
           this.Stores?.BannersStore.setBanners(_banners);
      }
     } catch (error) {
         console.warn(error);   
     }
      })
  }
  public async load() {
    try {
      // await this.loadFavs();
      // console.log("connected:", this.private_client.connected)
      
      if(!this.private_client.connected){
       this.private_client = await aIOClientPrivate(this.fingerprint,this.phone)
       this.private_client.on("connect", async ()=>{
        //  console.log("connected");
        await this.LoadShops();
        await this.loadAddons();
        await this.loadcatalogs();
        await this.loadbanners();
        await this.loadCards();
        // await this.loadDelivery();
        await this.loadtags();
        await this.LoadAddresses()
       })
      } else {
        await this.LoadShops();
        await this.loadAddons();
        await this.loadcatalogs();
        await this.loadbanners();
        await this.loadCards();
        // await this.loadDelivery();
        await this.loadtags();
      }
      return true;
    } catch (error) {
      throw new Error("error loading:" + JSON.stringify(error));
    }
  }
}