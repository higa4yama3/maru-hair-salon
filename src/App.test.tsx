import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import "@testing-library/jest-dom";
import App from "./App";

// The full booking takes about 4s locally; the default 5s limit is too tight for CI
jest.setTimeout(30_000);

const scrolledTo: string[] = [];

beforeEach(() => {
  scrolledTo.length = 0;
  window.IntersectionObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  } as unknown as typeof IntersectionObserver;
  window.scrollTo = () => {};
  Element.prototype.scrollIntoView = function (this: Element) {
    scrolledTo.push(this.id);
  };
});

const chooseMenuItem = () =>
  userEvent.click(screen.getByRole("button", { name: /^カット.*5,500/ }));

/** The first open day of next month, so the result never depends on today. */
async function openFirstDayOfNextMonth() {
  const day = screen.getAllByRole("button", { name: /空きあり$/ })[0];
  await userEvent.click(day);
  return within(screen.getByRole("group", { name: "時間帯" })).getAllByRole("button");
}

describe("booking flow", () => {
  it("starts at the menu until one is chosen, then goes to the calendar", async () => {
    render(<App />);
    const reserve = screen.getByRole("button", { name: "予約する" });

    await userEvent.click(reserve);
    expect(scrolledTo).toEqual(["menu"]);

    await chooseMenuItem();
    await userEvent.click(reserve);
    expect(scrolledTo).toEqual(["menu", "calendar"]);
  });

  it("stops offering a slot once it has been booked", async () => {
    render(<App />);
    await userEvent.click(screen.getByRole("button", { name: "次の月" }));
    await chooseMenuItem();
    const slot = (await openFirstDayOfNextMonth())[0];
    const label = slot.textContent!;
    await userEvent.click(slot);

    await userEvent.type(screen.getByLabelText("お名前"), "山田 太郎");
    await userEvent.type(screen.getByLabelText("電話番号"), "０９０１２３４５６７８");
    await userEvent.click(screen.getByRole("button", { name: "予約内容を確認" }));
    expect(within(screen.getByRole("dialog")).getByText("09012345678")).toBeInTheDocument();

    await userEvent.click(screen.getByRole("button", { name: "予約を確定する" }));
    const completed = await screen.findByRole("dialog", {
      name: "ご予約ありがとうございます",
    });
    expect(completed).not.toHaveTextContent("SMS");
    await userEvent.click(within(completed).getByRole("button", { name: "閉じる" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());

    await chooseMenuItem();
    const labels = (await openFirstDayOfNextMonth()).map((b) => b.textContent);
    expect(labels).not.toContain(label);
  });
});
