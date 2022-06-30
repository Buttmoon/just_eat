import { RootStore, RootStoreType } from "./"

test("can be created", () => {
  const instance = RootStore.create({} as RootStoreType)

  expect(instance).toBeTruthy()
})
