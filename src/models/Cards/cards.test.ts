import { Cards, TypeCards, CardsType} from "./cards"

test("can be created", () => {
  const instance = Cards.create({} as CardsType)

  expect(instance).toBeTruthy()
})
