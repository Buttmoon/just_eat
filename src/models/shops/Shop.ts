
import { types, Instance, SnapshotOut, isAlive } from 'mobx-state-tree';
// import Adresse from '../../components/Adresse';
import { freeMe, makeid } from '../../tools';
import __ from 'lodash';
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
const Shop = types.model({
  id: types.optional(types.string, makeid(8)),
  image: types.maybeNull(types.string),
  distance: types.maybeNull(types.string),
  location: types.maybeNull(types.string),
  city: types.maybeNull(types.string),
  street:types.maybeNull(types.string),
  building:types.maybeNull(types.string),
  flat: types.maybeNull(types.number),
  floor: types.maybeNull(types.number),
  unit: types.maybeNull(types.string),
  colse: types.maybeNull(types.string),
  cordinations: types.maybeNull(types.string),
  open: types.maybeNull(types.string),
  status: types.optional(types.boolean, false),
  phone: types.maybeNull(types.string)
})

interface ShopType extends Instance<typeof Shop> { }
const Shops = types.model({
  list: types.optional(types.array(Shop), [] as any),
}).actions((self) => ({
  AddShop: (payload: ShopType) => {
    return new Promise((resolve, reject) => {
      let exist = self.list?.findIndex(e => e.id == payload.id) != -1;
      if (payload && isAlive(self)) {
        if (exist) {
          self.list?.push(payload);
        } else {
          let remain = self.list?.filter(s => s.id != payload.id) as Array<ShopType>;
          self.list?.replace(remain)
          resolve("ok")
        }
      } else {
        reject("")
      }
    })
  },
  flush() {
    isAlive(self) ? self.list = [] as any : null;
  },
  pushAllShops(payload: Array<ShopType>) {
    return new Promise((resolve, reject) => {
      if (isAlive(self)) {
        if (!self.list || self.list?.length == 0) {
          self.list?.replace(payload)
        }
        // console.log(payload);
        resolve("ok")
      } else {
        reject("")
      }
    })
  },
  changeStatus: (id: string, status: boolean) => {
    // console.log(id, status);
    // fix font side refresh 
    try {
      self.list.forEach((address) => {
        // console.log(address.id, id );
        address.status = address.id === id ? true : false
      })
      // console.log(self.list.flatMap(s=>s.status), id, status);
    } catch (error) {
      // console.log(error);
    }
  },
  changeDistance: (id: string | undefined, distance: string) => {
    try {
      let exist = self.list.find(s => s.id == id)
      if (exist) {
        exist.distance = distance
      }
      // console.log(self.list.flatMap(s=>s.status), id, status);
    } catch (error) {
      // console.log(error);
    }
  },
  removeShop: (id: string) => {
    return new Promise((resolve, reject) => {
      let exist = self.list?.findIndex(e => e.id == id) != -1;
      if (isAlive(self) && id) {
        let remain = self.list?.filter(e => e.id != id) as Array<ShopType>;
        self.list?.replace(remain);
        resolve("ok")
      } else {
        reject("")
      }
    })
  },
  getActive() {
    return self.list.find(s => s.status)
  }
}))
  .views((self) => ({
    ListShops() {
      if (self.list && self.list.length > 0) {
        if (self.list[0]) {
          let _list = freeMe(self.list);
          let sorted_list = __.sortBy(_list, ["distance"])
          if(!self.getActive() && sorted_list[0]?.distance != "---"){
             self.changeStatus(sorted_list[0]?.id as any, true)
          }
          return sorted_list;
        } else {
          return self.list
        }
      } else {
        return []
      }
    }
  }))

interface TypeShops extends Instance<typeof Shops> { }
interface ShopsType extends SnapshotOut<typeof Shops> { }
export { Shops };
export type { TypeShops, ShopType, ShopsType };
export { Slogans };