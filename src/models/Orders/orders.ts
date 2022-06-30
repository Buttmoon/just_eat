import { types, Instance, SnapshotOut, detach, isAlive } from 'mobx-state-tree';
import { status } from '../../tools/status';
const option = types.model({
  name:types.optional(types.string,""),
  price:types.optional(types.string, "")
})
const CheckItem = types.model({
  id:types.string,
  count:types.number,
  img:types.string,
  name:types.string,
  options: types.optional(types.array(option), []),
  product_id:types.optional(types.string, ""),
  price:types.optional(types.string, ""),
})
const Check = types.model({
    id:types.maybeNull(types.string),
    methods:types.optional(types.array(types.boolean), [false, true]),
    isdelivery:types.optional(types.boolean, false),
    orderid:types.string,
    date:types.optional(types.Date, new Date()),
    promo:types.optional(types.number, 0),
    promocode:types.optional(types.string, ""),
    status:types.optional(types.string, status.inprocess),
    orders:types.optional(types.array(CheckItem), []),
    price:types.optional(types.string, "000"),
})
const Checks = types.model({
    list: types.optional(types.array(Check), []),
}).actions((self) => ({
    setOrders(payload: any) {
        if(isAlive(self))  self.list = payload.list
    },
    pushCheck(payload:MyCheck){
      return new Promise((resolve, reject)=>{
        try {
          if(isAlive(self)){
            let _exist = self.list.findIndex(e=>e.orderid == payload.orderid) != -1;
            if(!_exist){
              self.list.unshift(payload)
              resolve({status:true})
            } else {
              resolve({status:false})
            }
          } else {
            throw new Error("no alive")
          } 
        } catch (error) {
          reject(error)
        }
      })
    },
    reverseOrder(){
      return isAlive(self) && self.list?.length > 0 ? self.list.reverse() : [];
    }
}))
.views(self=>({
    Orderslist(){
        return isAlive(self) && self.list?.length > 0 ? self.list : [];
    }
}))
type MyCheck = Instance<typeof Check> 
interface TypeChecks extends Instance<typeof Checks> { }
interface ChecksType extends SnapshotOut<typeof Checks> { }
export { Checks };
export type {MyCheck, ChecksType, TypeChecks };
