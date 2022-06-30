import { Checks,ChecksType, TypeChecks} from "./orders"

test("can be created", () => {
  const instance = Checks.create({} as ChecksType)

  expect(instance).toBeTruthy()
})
