import {types, Instance, SnapshotOut, isAlive} from 'mobx-state-tree';
const Option = types.model({
  product_id: types.string,
  category_id: types.string,
  id: types.string,
  name: types.string,
  price: types.number,
});
const Options = types
  .model({
    list: types.optional(types.array(Option), []),
  })
  .actions(self => ({
    addOption: (option: TypeOption, max: number) => {
      return new Promise((resolve, reject) => {
        try {
          if (!isAlive(self)) reject(null);
          let exist = self.list?.find(e => e.id == option.id && e.product_id == option.product_id);
          let _exist = self.list?.filter(
            e => e.category_id == option.category_id && e.product_id == option.product_id
          );
          if (exist) {
            self.list?.remove(exist);
            resolve('true 2');
          } else {
            if (!!_exist && _exist.length < max) {
              self.list?.push(option);
              resolve('true 0');
            } else {
              try {
                self.list = self.list?.filter(s=>s.category_id != option.category_id  || s.product_id != option.product_id) as any || [];
                self.list?.push(option);
                resolve('true 1:'+max);
              } catch (error) {
                resolve('true 1' + error);
              }
            }
          }
        } catch (error) {
          reject(error);
        }
      });
    },
  }))
  .views(self => ({
    listById(id:number | string){
     try {
      let list  = self.list?.filter(w=>w.product_id == id)
      return list ? list : [];
     } catch (error) {
       return []
     }
    },
    exist(id:number | string){
      try {
       let exist  = self.list?.findIndex(w=>w.product_id == id) != -1
       return exist ? exist : false;
      } catch (error) {
        return false
      }
     },
    total: () =>{
      let totallist = self.list?.map(e=>e.price);
      return totallist?.reduce((a, b) => (Number(a) + Number(b))) || 0
    },
    totalByid: (id:number | string) =>{
      let totallist = self.list?.filter(e=>e.product_id == id).map(e=>e?.price | 0);
      return totallist.length > 0 ? totallist?.reduce((a, b) => (Number(a) + Number(b))) : 0
    }
  }));

interface TypeOptions extends Instance<typeof Options> {}
interface TypeOption extends Instance<typeof Option> {}
interface OptionsType extends SnapshotOut<typeof Options> {}
export {Options};
export type {TypeOptions, OptionsType};
