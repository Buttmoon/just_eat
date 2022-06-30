import { forSlideLeft } from '@react-navigation/stack/lib/typescript/src/TransitionConfigs/HeaderStyleInterpolators';
import { types, Instance, SnapshotOut, isAlive } from 'mobx-state-tree';


const Delivery = types.model({
    distance: types.string,
    duration: types.string,
    price: types.string
})
const Configs = types.model({
    listDelivery: types.optional(types.array(Delivery), []),
    address: types.maybeNull(types.string),
    comment: types.optional(types.string, "")
}).actions((self) => ({
    setDelivery(payload: any) {
        try {
            if (isAlive(self)) self.listDelivery = payload
        } catch (error) {
            console.warn(error);
        }
    },
    setComment(value: string) {
        self.comment = value || "";
    },
    removeComment(){
        self.comment = ""
    },
    setAddress(address: string) {
        try {
            if (isAlive(self)) self.address = address
        } catch (error) {
            console.warn(error);
        }

    }
}))
    .views(self => ({
        getcomment() {
            return self.comment
        },
        delivery: () => {
            return self?.listDelivery || []
        }
    }))
interface TypeDelivery extends Instance<typeof Delivery> { }
interface TypeConfigs extends Instance<typeof Configs> { }
interface ConfigsType extends SnapshotOut<typeof Configs> { }
export { Configs };
export type { TypeDelivery, TypeConfigs, ConfigsType };
