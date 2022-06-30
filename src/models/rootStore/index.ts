import { types, SnapshotOut, Instance, onSnapshot, IStateTreeNode, IAnyType, applySnapshot } from "mobx-state-tree";
import { createContext, useContext } from "react"
import * as storage from "../../storage";
import { ClearStorage } from "../../storage";
import { Addons } from "../Addons/addons";
import { Addresses } from "../Address/Address";
import { Banners } from "../Banners/Banners";
import { Cards } from "../Cards/cards";
import { Catalogs } from "../Catalogs/Catalogs";
import { Configs } from "../Configs/config";
import { Favs } from "../Favs/favs";
import { Options } from "../Options/Options";
import { Checks } from "../Orders/orders";
import { PreOrders } from "../PreOrder/PreOrder";
import { Shops } from "../shops/Shop";
import { Tags } from "../Tags/Tags";
import { User } from "../User/user"
// import * as Reactotron from "reactotron-react-native";
// import { mst } from "reactotron-mst"
const initialState = {
    usersStore:{},
    favsStore:{},
    tagsStore:{},
    ordersStore:{},
    cardsStore:{},
    catalogsStore:{},
    BannersStore:{},
    AddonsStore:{},
    ConfigsStore:{},
    OptionsStore:{},
    ChecksStore:{},
    AddressStore:{},
    ShopsStore:{}
}
const RootStoreModel = types.model("RootStore").props({
    usersStore:types.optional(User, {} as any),
    favsStore:types.optional(Favs, {} as any),
    tagsStore:types.optional(Tags, {} as any),
    ordersStore:types.optional(PreOrders, {} as any),
    cardsStore:types.optional(Cards, {} as any),
    catalogsStore:types.optional(Catalogs, {} as any),
    BannersStore:types.optional(Banners, {} as any),
    AddonsStore:types.optional(Addons, {} as any),
    ConfigsStore:types.optional(Configs, {} as any),
    OptionsStore:types.optional(Options, {} as any),
    ChecksStore:types.optional(Checks, {} as any),
    AddressStore:types.optional(Addresses, {} as any),
    ShopsStore:types.optional(Shops, {})
}).actions((self)=>({
    reset: () => {
        applySnapshot(self,initialState)
    }
}))
/**
 * The RootStore instance.
 */
interface RootStore extends Instance<typeof RootStoreModel> { }

/**
 * The data of a RootStore.
 */
interface RootStoreSnapshot extends SnapshotOut<typeof RootStoreModel> { }

const RootStoreContext = createContext<RootStore>({} as RootStore)
const ROOT_STATE_STORAGE_KEY = "sdn1s2oi3d1";
/**
 * The provider our root component will use to expose the root store
 */
const RootStoreProvider = RootStoreContext.Provider
// track changes & save to storage
// const RX = /postProcessSnapshot|@APPLY_SNAPSHOT/
async function setupRootStore() {
    let rootStore: RootStore
    let data: any
    try {
        // load data from storage
        // Reactotron.default.configure({
        //     name: "pimstea"|| require("../../../package.json").name,
        //     host: "192.168.1.102",
        //   })
        // Reactotron.default.use(mst({
        //     filter: (event) => RX.test(event.name) === false,
        //   }));
        data = (await storage.load(ROOT_STATE_STORAGE_KEY)) || {}
        rootStore = RootStoreModel.create(data);
        onSnapshot(rootStore, (snapshot) => storage.save(ROOT_STATE_STORAGE_KEY, snapshot))
        // Reactotron.default.trackMstNode(rootStore)
    } catch (e) {
        await ClearStorage();
        rootStore = RootStoreModel.create(data);
        console.error("store:", e);
    }
    return rootStore
}

/**
 * A hook that screens can use to gain access to our stores, with
 * `const { someStore, someOtherStore } = useStores()`,
 * or less likely: `const rootStore = useStores()`
 */
const useStores = () => useContext(RootStoreContext)

export { setupRootStore, useStores, RootStoreProvider };    export type { RootStoreSnapshot, RootStore };

