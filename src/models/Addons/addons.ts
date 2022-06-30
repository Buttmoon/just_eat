import { types, Instance, SnapshotOut, isAlive } from 'mobx-state-tree';
const Addon = types.model({
    id: types.number,
    product_id: types.number,
    img: types.string,
    name: types.string,
    price: types.string,
    status: types.optional(types.boolean, false)
})
const Addons = types.model({
    list:types.maybeNull(types.array(Addon)),
}).actions((self)=>({
    setAddon(payload:TypeAddons){
      if(isAlive(self)) self.list = payload.list;
    },
    switchStatus(id:number,status:boolean){
     try {
      if(isAlive(self)) {
        const _item = self.list?.find(e=>e.product_id == id);
        if(_item){
          _item.status =  status || false;
        }
      }
     } catch (error) {
      //  console.log(error);
     }
    }
}))
.views((self)=>({
  listAddons(){
    return self.list || [
        {
          id:0,
          product_id:200001,
          name:"Крышечка",
          price:"бесплатно",
          status:true,
          uri:"https://res.cloudinary.com/dupagadir/image/upload/v1635788555/pimstea/0d57908aeb1cc7dcf65d956bf35bbec4_a1vrd1.png"
        },
        {
          id:2,
          product_id:200002,
          name:"Хот Дог",
          price:"139₽",
          status:false,
          uri:"https://res.cloudinary.com/dupagadir/image/upload/v1635788792/pimstea/e1f672f7085ede8f840d3265001d1369_zyjhpb.png"
        },
        {
          id:3,
          product_id:200003,
          name:"Вода, 250ml",
          price:"099₽",
          status:false,
          uri:"https://res.cloudinary.com/dupagadir/image/upload/v1635788574/pimstea/83c535df6b7ee9f544c323708b1aded6_etum7b.png"
        },
        {
          id:4,
          product_id:200004,
          name:"Хот Дог",
          price:"139₽",
          status:false,
          uri:"https://res.cloudinary.com/dupagadir/image/upload/v1635788792/pimstea/e1f672f7085ede8f840d3265001d1369_zyjhpb.png"
        },
      ]
}
}))

interface TypeAddons extends Instance<typeof Addons> { }
interface AddonsType extends SnapshotOut<typeof Addons> { }
export { Addons };
export type { TypeAddons, AddonsType };
