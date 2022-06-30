import { types, Instance, SnapshotOut } from 'mobx-state-tree';

const Tags = types.model({
    list: types.maybeNull(types.array(types.string)),
}).actions((self) => ({
    setTags(payload: TypeTags) {
       self = payload
    },
}))
.views(self=>({
    Tagslist(){
        return self.list || [
            "Личи", "Персик", "Клубника", "Крем", "Жасмин", "Матча", "Ройбуш"
        ];
    }
}))

interface TypeTags extends Instance<typeof Tags> { }
interface TagsType extends SnapshotOut<typeof Tags> { }
export { Tags };
export type { TypeTags, TagsType };
