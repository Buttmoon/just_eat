import { CatalogsType, TypeCatalogs,Catalogs} from "./Catalogs"

test("can be created", () => {
  const instance = Catalogs.create({} as CatalogsType)

  expect(instance).toBeTruthy()
})
