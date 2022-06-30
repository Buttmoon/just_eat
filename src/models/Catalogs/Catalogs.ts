import { types, Instance, SnapshotOut, isAlive } from 'mobx-state-tree';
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
const Products = types.model({
    id: types.number,
    product_id: types.number,
    img: types.string,
    tags: types.optional(types.array(types.string), []),
    name: types.string,
    count: types.optional(types.number, 1),
    prices: types.optional(types.array(Price), []),
    oldprices: types.maybeNull(types.array(Price)),
    status: types.optional(types.boolean, false),
    temperature: types.optional(types.array(ImportantDops), []),
    cream: types.optional(types.array(ImportantDops), []),
    milk:types.optional(types.array(Topings),[]),
    additionalTopping: types.optional(types.array(Topings),[])

})
const Catalog = types.model({
    id: types.number,
    name: types.string,
    stores_ids: types.optional(types.array(types.number), [0]),
    products: types.optional(types.array(Products), [])
})
const Catalogs = types.model({
    Catalogs: types.maybeNull(types.array(Catalog)),
}).actions((self) => ({
    setCatalogs(payload: any) {
        
        try {
            self.Catalogs = payload.list;
        } catch (error) {
             console.log("setCatalogs error:", error);
        }
    },
    findOne({ id }: { id: number; }) {
        try {
            let _All = Array().concat(self.Catalogs?.map((e: any) => e.products)).flat();
            return _All.find(e => e.id == id);
        } catch (error) {
            return error;
        }
    },
    async findOneAsync({ id }: { id: number; }) {
        try {
            let _All = Array().concat(self.Catalogs?.map((e: any) => e.products)).flat();
            return _All.find(e => e.id == id);
        } catch (error) {
            return error;
        }
    },
    findOneFortags({ id }: { id: number; }) {
        try {
            let _All = Array().concat(self.Catalogs?.map((e: any) => e.products)).flat();

            return _All.find(e => e.product_id == id);
        } catch (error) {
            return error;
        }
    },
    findOneForPanel({ id }: { id: number; }) {
        return new Promise((resolve, reject) => {
            try {
                if(isAlive(self)){
                    let _All = Array().concat(self.Catalogs?.map((e: any) => e.products)).flat();
                    resolve(_All.find(e => e.product_id == id));
                } else {
                    throw new Error("none")
                }
            } catch (error) {
                reject(error);
            }
        })
    },
    switchStatus(id: number, status: boolean) {
        try {
            let _All = Array().concat(self.Catalogs?.map((e: any) => e.products));
            let pr = _All.find(e => e.id == id);
            pr.status = status
        } catch (error) {
            return error;
        }
    },
}))
    .views(self => ({
        allProducts: () => Array().concat(self.Catalogs?.map((e: any) => e.products)),
        product({ id, name }: { id: number; name: string; }) {
            try {
                let _All = Array().concat(self.Catalogs?.map((e: any) => e.products));
                return _All.find(e => e.id == id);
            } catch (error) {
                return error;
            }
        },

        Catalogslist() {
            return self.Catalogs || [
                {
                    stores_ids: [0],
                    id: 0,
                    name: "Pure tea",
                    products: [
                        {
                            img: "https://res.cloudinary.com/dupagadir/image/upload/s--d5iJGF-B--/q_auto:low/v1635789582/pimstea/283ed12f0fb155ed1178a7352cb69fbe_atezrm.jpg",
                            name: "Pineapple",
                            prices: [{ size: "200ml", price: "399₽" }],
                            product_id: 0,
                            oldprices: null,
                            tags: ["Клубника", "Персик", "Личи"],
                            status: false
                        },
                        {
                            img: "https://res.cloudinary.com/dupagadir/image/upload/s--YQnmPOfv--/q_auto:low/v1635789528/pimstea/fd132ea565066894c337dd0dea90cb20_t5heqs.jpg",
                            name: "Da Hong Pao",
                            product_id: 1,
                            prices: [{ size: "200ml", price: "499₽" }],
                            tags: ["Клубника", "Персик", "Личи"],
                            status: false,
                            oldprices: null
                        },
                        {
                            img: "https://res.cloudinary.com/dupagadir/image/upload/s--1VmgfRlw--/q_auto:low/v1635789556/pimstea/6fd239a982826e47bfebda2d63091d1f_fmoqr4.jpg",
                            name: "Rooibos",
                            prices: [{ size: "200ml", price: "499₽" }],
                            product_id: 2,
                            tags: ["Клубника", "Персик", "Личи"],
                            oldprices: null,
                            status: false
                        },
                        {
                            img: "https://res.cloudinary.com/dupagadir/image/upload/s--r7kzvDWT--/q_auto:low/v1635789503/pimstea/510cc7fc211675941f1609b7143e9e19_gxaiyn.jpg",
                            name: "Pure Mango",
                            prices: [{ size: "200ml", price: "399₽" }],
                            product_id: 3,
                            tags: ["Клубника", "Персик", "Личи"],
                            oldprices: [{ size: "200ml", price: "549₽" }],
                            status: false
                        }
                    ]
                },
                {
                    stores_ids: [0],
                    id: 1,
                    name: "Tea & Cream",
                    products: [
                        {
                            img: "https://res.cloudinary.com/dupagadir/image/upload/s--QGtepgjS--/q_auto:low/v1635789609/pimstea/26a1d313c7f40fa0e00dc0e178d3e672_ku5sxx.jpg",
                            name: "Da Hong Pao",
                            prices: [{ size: "200ml", price: "499₽" }],
                            product_id: 3,
                            tags: ["Клубника", "Персик", "Личи"],
                            oldprices: null,
                            status: false
                        },
                        {
                            img: "https://res.cloudinary.com/dupagadir/image/upload/s--OGaVg5Nl--/q_auto:low/v1635789633/pimstea/db61384c4351ba23d968e6886e528316_sih2ze.jpg",
                            name: "Pineapple",
                            prices: [{ size: "200ml", price: "499₽" }],
                            product_id: 4,
                            tags: ["Клубника", "Персик", "Личи"],
                            oldprices: [{ size: "200ml", price: "549₽" }],
                            status: false
                        },
                        {
                            img: "https://res.cloudinary.com/dupagadir/image/upload/s--49SSgRk---/q_auto:low/v1635789665/pimstea/1223c39301e117922df815bba5d90b7e_yjv6zi.jpg",
                            name: "Pure Mango",
                            prices: [{ size: "200ml", price: "399₽" }],
                            product_id: 5,
                            tags: ["Клубника", "Персик", "Личи"],
                            oldprices: [{ size: "200ml", price: "549₽" }],
                            status: false
                        },
                        {
                            img: "https://res.cloudinary.com/dupagadir/image/upload/s--rJrSgdgK--/q_auto:low/v1635898721/pimstea/b47cb64ab67ffb2fee8f531559ff9c3a_g5c67a.jpg",
                            name: "Rooibos",
                            prices: [{ size: "200ml", price: "399₽" }],
                            product_id: 6,
                            tags: ["Клубника", "Персик", "Личи"],
                            oldprices: null,
                            status: false
                        }
                    ]
                },
                {
                    stores_ids: [0],
                    id: 2,
                    name: "Tea & Fruits",
                    products: [
                        {
                            img: "https://res.cloudinary.com/dupagadir/image/upload/s--d5iJGF-B--/q_auto:low/v1635789582/pimstea/283ed12f0fb155ed1178a7352cb69fbe_atezrm.jpg",
                            name: "Pineapple",
                            prices: [{ size: "200ml", price: "499₽" }],
                            product_id: 7,
                            tags: ["Клубника", "Персик", "Личи"],
                            oldprices: [{ size: "200ml", price: "549₽" }],
                            status: false
                        },
                        {
                            img: "https://res.cloudinary.com/dupagadir/image/upload/s--YQnmPOfv--/q_auto:low/v1635789528/pimstea/fd132ea565066894c337dd0dea90cb20_t5heqs.jpg",
                            name: "Da Hong Pao",
                            prices: [{ size: "200ml", price: "499₽" }],
                            product_id: 8,
                            oldprices: null,
                            tags: ["Клубника", "Персик", "Личи"],
                            status: false
                        },
                        {
                            img: "https://res.cloudinary.com/dupagadir/image/upload/s--1VmgfRlw--/q_auto:low/v1635789556/pimstea/6fd239a982826e47bfebda2d63091d1f_fmoqr4.jpg",
                            name: "Rooibos",
                            prices: [{ size: "200ml", price: "399₽" }],
                            product_id: 9,
                            tags: ["Клубника", "Персик", "Личи"],
                            oldprices: null,
                            status: false
                        },
                        {
                            img: "https://res.cloudinary.com/dupagadir/image/upload/s--r7kzvDWT--/q_auto:low/v1635789503/pimstea/510cc7fc211675941f1609b7143e9e19_gxaiyn.jpg",
                            name: "Pure Mango",
                            prices: [{ size: "200ml", price: "499₽" }],
                            product_id: 10,
                            tags: ["Клубника", "Персик", "Личи"],
                            oldprices: [{ size: "200ml", price: "549₽" }],
                            status: false
                        }
                    ]
                },
            ];
        }
    }))

interface TypeCatalogs extends Instance<typeof Catalogs> { }
interface CatalogsType extends SnapshotOut<typeof Catalogs> { }
export { Catalogs };
export type { TypeCatalogs, CatalogsType };
