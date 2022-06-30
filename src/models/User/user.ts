import { types, Instance, SnapshotOut, isAlive } from 'mobx-state-tree';
const cords =  types.model({
  lat:types.maybeNull(types.string),
  lon:types.maybeNull(types.string)
})
interface Cords extends Instance<typeof cords>{};
const User = types.model({
    name:types.maybeNull(types.string),
    avatar:types.maybeNull(types.string),
    phone:types.maybeNull(types.string),
    address:types.maybeNull(types.string),
    fingerPrint:types.maybeNull(types.string),
    store_id:types.optional(types.number, 0),
    refreshingStatus:types.optional(types.boolean, false),
    delivery: types.optional(types.boolean, false),
    cords: types.optional(cords,{} as any),
    claim_id:types.optional(types.string,"id"),
    last_order_id:types.optional(types.string,"id"),

}).actions((self)=>({
  setCords(cords:any){
    if(isAlive(self)){
      self.cords = Object.keys(cords).length > 0  ? cords : {} as any
    }
  },
    setUser:(user:UserType)=>{
        self = user;
    },
    setStore:(id:number)=>{
        self.store_id = id
    },
    refresh(){
        self.refreshingStatus = !self.refreshingStatus
    },
    setName:(name:string)=>{
        self.name = name;
    },
    setPhone:(phone:string)=>{
      self.phone = phone;
    },
    setAvatar:(avatar:string|null)=>{
     self.avatar = avatar;
    },
    setAddress:(address:string)=>{
     self.address = address;
    },
    setClaim:(claim_id:string)=>{
      self.claim_id = claim_id;
     },
     setLAstOrderId:(last_order_id:string)=>{
       self.last_order_id = last_order_id;
      },
    setDelivery(f:boolean){
        try {
          if(isAlive(self)) self.delivery = f
        } catch(err){
          // console.log(err);
          
        }
      },
    setFingerPrint:async (fingerPrint:string|null)=>{
     self.fingerPrint = fingerPrint;
    }
}))

interface TypeUser extends Instance<typeof User> { }
interface UserType extends SnapshotOut<typeof User> { }
export { User };
export type { UserType, TypeUser };
