import { PreOrders, PreOrdersType, TypePreOrders } from "./PreOrder"

test("can be created", () => {
  const instance = PreOrders.create({} as PreOrdersType)

  expect(instance).toBeTruthy()
})
