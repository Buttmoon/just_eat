import { Tags, TagsType, TypeTags } from "./Tags"

test("can be created", () => {
  const instance = Tags.create({} as TagsType)

  expect(instance).toBeTruthy()
})
