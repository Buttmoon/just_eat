import { extendObservable } from 'mobx';
import { types, Instance, SnapshotOut, isAlive } from 'mobx-state-tree';
import { generateUUID } from '../../tools';
// const Price = types.model({
//     size: types.string,
//     price: types.string
// })
export const getCode = (v:any[])=>v?.join("")?.split("").reduce((e:any,w:any)=>String(Number(e) ? Number(e)+w.codePointAt() : e.codePointAt()+w.codePointAt()))
const option = types.model({
    name:types.string,
    price:types.number
})
interface order {
    id: string,
    product_id: number,
    img: string,
    name: string,
    count: number | 1 ,
    price: string,
    options?:Array<{name:string, price:number}>
}
const PreOrder = types.model({
    id: types.string,
    product_id: types.number,
    img: types.string,
    name: types.string,
    count: types.optional(types.number, 1),
    price: types.string,
    options:types.optional(types.array(option), [])
})
const PreOrders = types.model({
    list: types.optional(types.array(PreOrder), []),
    refresh:types.optional(types.boolean, true),
    delivery_price: types.optional(types.string, "0")
}).actions((self) => ({
    async setDeliveryPrice(payload:string){
       // console.log('dasd: ',payload)
        self.delivery_price = payload;
    },
    async setOrder(payload: order) {
        try {
            self.refresh = !self.refresh;
            let _indexed = self.list?.filter(e => e.product_id === payload.product_id);
            _indexed ?
               (self.list?.push({...payload, options:[]}), _indexed.map((s)=>self.list?.remove(s))) :
                self.list?.push({...payload, options:[]});
                return _indexed
        } catch (error) {
           return error;
        }
    },
    async customOrder(payload: order | any) {
        try {
            self.refresh = !self.refresh;
            // let options0 = getCode(payload.options?.map((e:any)=>e.name))
            // let options1 = getCode(payload.options?.map((e:any)=>e.name))

            
            let _indexed = self.list?.filter(e => e.product_id === payload.product_id && JSON.stringify(e.options) == JSON.stringify(payload.options));
            _indexed.length > 0 ?
               (self.list?.push({...payload, count:_indexed[0].count + 1}), _indexed.map((s)=>self.list?.remove(s))) :
                self.list?.push(payload);
                return _indexed
        } catch (error) {
           return error;
        }
    },
    async removeOrder(payload:{id:number}){
        let _indexed = self.list?.find(e => e.product_id === payload.id);
        return _indexed &&
        self.list?.remove(_indexed);
    },
    async remove(payload:{id:string}){
        let _indexed = self.list?.find(e => e.id === payload.id);
        return _indexed &&
        self.list?.remove(_indexed);
    },
    exist(id:number|string){
    return isAlive(self) ? self.list?.findIndex(e=>e.product_id == id) !== -1 : false
    },
   async ConcelOrders(){
        self.list?.clear()
    },
    setOrderCount(id:string, count:number){
        try {
            let _indexed = self.list.find(e=>e.id == id);
            if(_indexed){
                _indexed.count = count
            }
        } catch (error) {
            // console.log(error);
        }
    }
}))
.views(self=>({
    all(){
        return self.list as any
    },
    allPrices(){
        return self.list.map(s=>Number(s.price?.replace(/[^0-9,.]/g, "") ? Number(s.price?.replace(/[^0-9,.]/g, "")) * s.count :0)) as any
    },
    allOptions(){
        return self.list.map(s=>s.options) as any
    },
    findPreOrder(id:number){
        return self.list.find(e=>e.product_id == id)
        },
    orderslist(){
        return isAlive(self) ?  self.list || [] : [];
    },
    checking(delivery:number){
        let total = 0 + delivery;
        self.list.forEach(e=>{
            total += Number(e.price.substring(0, e.price.length - 1))
        })
        return Number(total).toFixed(2);
    }
}))
.volatile((self)=>({
    
    total(){
        if(isAlive(self)){
            let total = 0;
            total  += Number(self.allPrices().filter((e:any)=>e).length > 0 ? self.allPrices().filter((e:any)=>e).reduce((a:string,b:string)=>Number(a)+Number(b)) : 0)  ;
            total  += Number(self.delivery_price);
            // total += Number(self.allOptions().filter((e:any)=>e.length > 0).flat().map((e:any)=>e.price).length > 0  ? self.allOptions().filter((e:any)=>e.length > 0).flat().map((e:any)=>e.price).reduce((a:any,b:any)=>Number(a) ? a+Number(b) : Number(a)+Number(b) ) : 0);
            // return 1;
            return total;
        } else {
            return 0;
        }
    },
}))
interface TypePreOrder extends SnapshotOut<typeof PreOrder> { }
interface TypePreOrders extends Instance<typeof PreOrders> { }
interface PreOrdersType extends SnapshotOut<typeof PreOrders> { }
export { PreOrders };
export type { TypePreOrders, PreOrdersType };
