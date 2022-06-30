import { User, UserType } from "./user"

test("can be created", () => {
  const instance = User.create({} as UserType)

  expect(instance).toBeTruthy()
})
