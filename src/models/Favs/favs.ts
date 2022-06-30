import { types, Instance, SnapshotOut, isAlive } from 'mobx-state-tree';
import { makeid } from '../../tools';
const Fav = types.model({
    id:types.optional(types.string, makeid(8)),
    product_id:types.string,
    img:types.string
})
const Favs = types.model({
    list:types.optional(types.array(Fav), []),
    store_id:types.maybeNull(types.number)
}).actions((self)=>({
    // setFavs(payload:{
    //     list:any,
    //     store_id:number
    // }){
    //     self.list = payload.list;
    //     self.store_id = payload.store_id;
    // },
    check(payload:{
        product_id:string
    }){
        if(isAlive(self)){
            return self.list?.findIndex(e=>e.product_id==payload.product_id) !== -1;
        }
    },
    flash(){
        if(isAlive(self)){
            self.list = [] as any
        }
    },
    addFav(payload:{
        product_id:string,
        img:string
    }){
       if(isAlive(self)){
           let exist = self.list?.filter(e=>e.product_id==payload.product_id);
           if(exist.length > 0 ) return exist.forEach(e=>{self.list?.remove(e)});
           self.list?.push(payload)
        //    self.list?.forEach(e=>{self.list?.remove(e)});
       }
    }
}))
.views((self)=>({
    favsList(){
       return self.list || []
    }
}))

interface TypeFavs extends Instance<typeof Favs> { }
interface FavsType extends SnapshotOut<typeof Favs> { }
export { Favs };
export type { FavsType, TypeFavs };
