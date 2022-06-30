import { types, Instance, SnapshotOut, isAlive } from 'mobx-state-tree';
// import Adresse from '../../components/Adresse';
import { makeid } from '../../tools';
enum Slogans {
  etage = "этаж",
  homephone = "Код домофона",
  corpos = "Подъезд",
  appartement = "Кв/офис",
  removeAddres = "Удалить адрес?",
  removeAddressNotice = "Если это не случайность, продолжайте",
  remove = "Удалить",
  conce = "Отмена"
}
const Address = types.model({
  id: types.optional(types.string, makeid(8)),
  city: types.maybeNull(types.string),
  route: types.maybeNull(types.string),
  corpos: types.maybeNull(types.string),
  home: types.maybeNull(types.string),
  homephone: types.maybeNull(types.string),
  appartement: types.maybeNull(types.string),
  coords: types.maybeNull(types.string),
  coordsLon: types.maybeNull(types.string),
  coordsLat: types.maybeNull(types.string),
  etage: types.maybeNull(types.string),
  status:types.optional(types.boolean, false),
  front_door: types.maybeNull(types.string),
  tercom_code: types.maybeNull(types.string)
})
interface AddressType extends Instance<typeof Address> { }
const Addresses = types.model({
  list: types.optional(types.array(Address), [] as any),
}).actions((self) => ({
  addAddress: (payload: AddressType) => {
    return new Promise((resolve, reject) => {
      let exist = self.list?.findIndex(e=>e.id == payload.id) != -1;
      if (payload && isAlive(self)) {
        if(!exist) {
          self.list?.push(payload);
        } else {
          let remain = self.list?.filter(s=>s.id != payload.id) as Array<AddressType>;
          self.list?.replace(remain)
          resolve("ok")
        }
      } else {
        reject("")
      }
    })
  },
  pushAllAddress(payload:Array<AddressType>){
    return new Promise((resolve, reject)=>{
      if(isAlive(self)){
          if(!self.list || self.list?.length == 0) self.list?.replace(payload)
          resolve("ok")
      } else {
        reject("")
      }
    })
  },
  changeStatus:(id:string, status:boolean)=>{
        //  console.log("manipulation",id, status);
      // return new Promise((resolve, reject)=>{
        // fix font side refresh 
        try {
          self.list.forEach((address)=>{
            address.status = address.id === id ? true : false
          })
          // console.log(self.list.flatMap(s=>s.status), id, status);
          
        } catch (error) {
          // console.log(error);
          
        }  
      // })
  },
  removeAddress:(id:string)=>{
      return new Promise((resolve, reject)=>{
        try {
          self.list.forEach((address)=>{
            // console.log(address.id, id );
            address.status = address.id === id ? true : false
          })
          // console.log(self.list.flatMap(s=>s.status), id, status);
          
        } catch (error) {
          // console.log(error);
          
        }  
        
        let exist = self.list?.findIndex(e=>e.id == id) != -1;
          if(isAlive(self) && id){
              let remain = self.list?.filter(e=>e.id != id) as Array<AddressType>;
              self.list?.replace(remain);
              resolve("ok")
              
          } else {
            reject("")
          }
      })
  }
}))
  .views((self) => ({
    ListAddress() {
      return  self.list || []
    },
    getActive(){
      return self.list.find(s=>s.status)
    }
  }))

interface TypeAddresses extends Instance<typeof Addresses> { }
interface AddressesType extends SnapshotOut<typeof Addresses> { }
export { Addresses };
export type { TypeAddresses, AddressesType, AddressType };
export { Slogans };