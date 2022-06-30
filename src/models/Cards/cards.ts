import { types, Instance, SnapshotOut, detach, isAlive } from 'mobx-state-tree';
const Price = types.model({
    size: types.string,
    price: types.string
})
const Topings = types.model({
  toppingName: types.string,
  price: types.string
})
const ImportantDops = types.model({
  name:types.string
})
const Card = types.model({
    id:types.maybeNull(types.number),
    name:types.string,
    tags:types.optional(types.array(types.string), []),
    prices: types.optional(types.array(Price), []),
    oldprices: types.maybeNull(types.array(Price)),
    product_id:types.maybeNull(types.number),
    img:types.maybeNull(types.string),
    status: types.optional(types.boolean, false),
    temperature: types.optional(types.array(ImportantDops), []),
    cream: types.optional(types.array(ImportantDops), []),
    milk:types.optional(types.array(Topings),[]),
    additionalTopping: types.optional(types.array(Topings),[])
})
const Cards = types.model({
    list: types.maybeNull(types.array(Card)),
}).actions((self) => ({
    setCards(payload: any) {
        if(isAlive(self))  self.list = payload.list
    },
}))
.views(self=>({
    card(id:number){
     return isAlive(self) ? self.list?.find(e=>e.id==id) : {};
    },
    cardbyprid(id:number){
     return isAlive(self) ? self.list?.find(e=>e.product_id==id) : {};
    },
    Cardslist(){
        return isAlive(self) ? self.list : [
            {
              id: 0,
              name: "Strawgranny",
              img: "https://res.cloudinary.com/dupagadir/image/upload/s--UkYA7Wo6--/q_auto:low/v1637634118/pimstea/offer1_psnwqd.png",
              tags: ["Личи", "Персик", "Клубника"],
              product_id: 19,
              prices: [{
                size:"200ml",
                price:"399₽"
              },
              {
                size:"300ml",
                price:"449₽"
              }],
              oldprices:null,
              temperature: [],
              status: false,
              cream: [{name:"Cream Salty"}, {name:"Cream Coconut"}],
              milk: [],
              additionalTopping: [{ toppingName: "Cream Coconut", price: "100₽" }, { toppingName: "Cream Salty", price: "100₽" }, { toppingName: "Tapioca", price: "100₽" }]
            },
            {
              id: 1,
              name: "Matcha & Jasmine",
              img: "https://res.cloudinary.com/dupagadir/image/upload/s--WyQhIE7q--/q_auto:low/v1637634117/pimstea/offer0_whky3h.png",
              tags: ["Крем", "Жасмин", "Матча"],
              product_id: 17,
              prices: [{
                size:"200ml",
                price:"399₽"
              },
              {
                size:"300ml",
                price:"449₽"
              }],
              oldprices:null,
              status: false,
              temperature:  [{name:"Тёплый"},{name:"Холодный"}],
              cream: [{name:"Cream Salty"}, {name:"Cream Coconut"}],
              milk: [],
              additionalTopping: [{ toppingName: "Cream Coconut", price: "100₽" }, { toppingName: "Cream Salty", price: "100₽" }, { toppingName: "Strawberry", price: "100₽" },
                                  { toppingName: "Blueberry", price: "100₽" }, { toppingName: "Tapioca", price: "100₽" }, { toppingName: "Lychee", price: "100₽" },
                                  { toppingName: "Mango", price: "100₽" }, { toppingName: "Passion Fruit", price: "100₽" }, { toppingName: "Kiwi", price: "100₽" },
                                  { toppingName: "Кокосовое молоко", price: "30₽" }, { toppingName: "Банановое молоко", price: "30₽" }]
            }
          ];
    }
}))

interface TypeCards extends Instance<typeof Cards> { }
interface CardsType extends SnapshotOut<typeof Cards> { }
export { Cards };
export type { TypeCards, CardsType };
