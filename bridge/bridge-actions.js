// Actions shared with external Open Agentic Web partner sites via the hidden action bridge.
// Public catalog & child-fit reads are shared with "*" (public page facts only; zero visitor
// basket state). Cross-site hold window is restricted to exact named caller origins.
import { App } from "../script.js";
import { HoldWindow } from "./hold-window.js";
import { trustedHtml } from "../runtime/trusted-types.js";

class BridgeActions {
  static EVERY_SITE = ["*"];

  static PAGE = new URL("../index.html", import.meta.url).href;

  static registerActions(actions) {
    actions.register(BridgeActions.readStateAction());
    actions.register(BridgeActions.checkChildFitAction());
    actions.register(HoldWindow.definition());
  }

  static readStateAction() {
    return {
      name: "get_exchange_state",
      description: "Read KindredLoop's public inspected gear catalog (ids, brands, model codes, years, child age and weight limits, 7-day borrow and buy-out prices, assigned hubs), today's date and time, and public hub hours, policies and partner links. Leaves out visitor basket state. Changes nothing.",
      effect: "read",
      availability: "bridge",
      callerOrigins: BridgeActions.EVERY_SITE,
      inputSchema: {
        type: "object",
        properties: {},
        additionalProperties: false,
      },
      execute: BridgeActions.readState,
    };
  }

  static async readState() {
    const page = await BridgeActions.readPage(BridgeActions.PAGE);
    return {
      today: App.today(),
      catalog: App.catalogState(),
      pageFacts: App.factsIn(page),
    };
  }

  static checkChildFitAction() {
    return {
      name: "check_child_fit",
      description: "Check which KindredLoop strollers, cribs, carriers, bouncers, high chairs and balance bikes fit a child's age in months and weight in kilograms. Changes nothing.",
      effect: "read",
      availability: "bridge",
      callerOrigins: BridgeActions.EVERY_SITE,
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["childMonths", "childKg"],
        properties: {
          childMonths: {
            type: "number",
            minimum: 0,
            maximum: 72,
            description: "Child's age in months (0 to 72).",
          },
          childKg: {
            type: "number",
            minimum: 2,
            maximum: 30,
            description: "Child's weight in kilograms (2.0 to 30.0).",
          },
        },
      },
      execute: BridgeActions.checkChildFit,
    };
  }

  static checkChildFit(args) {
    return App.evaluateChildFit(args.childMonths, args.childKg);
  }

  static async readPage(url) {
    if (typeof DOMParser === "undefined") {
      throw new Error("Reading the site's page needs a browser.");
    }
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`The site's page answered ${response.status}.`);
    }
    const page = new DOMParser().parseFromString(trustedHtml(await response.text()), "text/html");
    const base = page.createElement("base");
    base.href = url;
    page.head.prepend(base);
    return page;
  }
}

export const registerActions = BridgeActions.registerActions;
