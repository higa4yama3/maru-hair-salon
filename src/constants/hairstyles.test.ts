import { HAIRSTYLES } from "./hairstyles";
import { MENU } from "./menu";

test("every menu item has its own hairstyle", () => {
  const withoutHairstyle = MENU.filter((m) => !HAIRSTYLES[m.id]).map((m) => m.name);
  expect(withoutHairstyle).toEqual([]);
});
