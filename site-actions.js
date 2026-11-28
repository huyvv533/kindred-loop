// Registers KindredLoop Gear Exchange's local operations with the browser agent runtime.
import { App } from "./script.js";

class SiteActions {
  static registerActions(actions) {
    actions.register(SiteActions.readStateAction());
    actions.register(SiteActions.checkChildFitAction());
    actions.register(SiteActions.addToBasketAction());
    actions.register(SiteActions.setBasketItemsAction());
    actions.register(SiteActions.placeDemoHoldAction());
  }

  static readStateAction() {
    return {
      name: "get_exchange_state",
      description: "Read the inspected gear catalog (ids, brands, model codes, years, child age and weight limits, 7-day borrow and buy-out prices, assigned hubs), the current reserve basket with its version, the latest hold receipt in this tab, today's date and time, and the page's facts including hub hours, phone number, boundaries and partner links. Call it before answering about any of these, and again in each turn that needs the current basket version.",
      effect: "read",
      inputSchema: {
        type: "object",
        properties: {},
        additionalProperties: false,
      },
      execute: SiteActions.readState,
    };
  }

  static readState() {
    return App.page.getState();
  }

  static checkChildFitAction() {
    return {
      name: "check_child_fit",
      description: "Check which strollers, cribs, carriers, bouncers, high chairs and balance bikes in KindredLoop match a child's age in months and weight in kilograms, and list excluded items with exact safety reasons. Changes nothing.",
      effect: "read",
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
      execute: SiteActions.checkChildFit,
    };
  }

  static checkChildFit(args) {
    return App.evaluateChildFit(args.childMonths, args.childKg);
  }

  static addToBasketAction() {
    return {
      name: "add_to_basket",
      description: "Call it only when the visitor asks, with a gear id from website_get_exchange_state. Adds 1 to 5 units of an item to the visible reserve basket in 7-day borrow or buy-out mode, keeping existing items. Returns the updated basket with its new version, or ok false with a reason.",
      effect: "write",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["id", "mode", "quantity"],
        properties: {
          id: {
            type: "string",
            enum: App.page.catalogIds(),
            description: "Gear id from website_get_exchange_state.",
          },
          mode: {
            type: "string",
            enum: ["borrow", "buy"],
            description: "Either borrow (7-day neighborhood lending) or buy (keep buy-out).",
          },
          quantity: {
            type: "integer",
            minimum: 1,
            maximum: 5,
            description: "How many units to add (1 to 5).",
          },
        },
      },
      execute: SiteActions.addToBasket,
    };
  }

  static addToBasket(args) {
    return App.page.addItem(args.id, args.mode, args.quantity);
  }

  static setBasketItemsAction() {
    return {
      name: "set_basket_items",
      description: "Call it only when the visitor asks to change quantities, switch between borrow and buy, or remove items from the reserve basket. Quantity 0 removes the item; unlisted items stay unchanged. Validates every line before changing anything.",
      effect: "write",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["items"],
        properties: {
          items: {
            type: "array",
            minItems: 1,
            maxItems: App.GEAR.length,
            description: "One entry per gear item to update.",
            items: {
              type: "object",
              additionalProperties: false,
              required: ["id", "mode", "quantity"],
              properties: {
                id: {
                  type: "string",
                  enum: App.page.catalogIds(),
                  description: "Gear id from website_get_exchange_state.",
                },
                mode: {
                  type: "string",
                  enum: ["borrow", "buy"],
                  description: "Borrow (7-day) or buy.",
                },
                quantity: {
                  type: "integer",
                  minimum: 0,
                  maximum: 5,
                  description: "New quantity; 0 removes the item.",
                },
              },
            },
          },
        },
      },
      execute: SiteActions.setBasketItems,
    };
  }

  static setBasketItems(args) {
    return App.page.setItems(args.items);
  }

  static placeDemoHoldAction() {
    return {
      name: "place_demo_hold",
      description: "Place a free 48-hour neighborhood hub pickup hold for the current reserve basket. First ask for the parent or caregiver name and preferred pickup hub; ask for a pickupTime only if they want a specific time between 09:00 and 19:00 today. In the turn you call this tool, first call website_get_exchange_state (or use the version from a basket change made after that read) to pass the current expectedVersion. The browser asks the visitor to confirm before placing the hold. No online payment is collected.",
      effect: "irreversible",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["parentName", "pickupHub", "expectedVersion"],
        properties: {
          parentName: {
            type: "string",
            maxLength: 80,
            description: "Parent or caregiver name for the pickup tag.",
          },
          pickupHub: {
            type: "string",
            enum: App.page.hubIds(),
            description: "Neighborhood hub id: maple_commons, harbor_library, or cedar_park.",
          },
          pickupTime: {
            type: "string",
            maxLength: 20,
            description: "Optional pickup time today as HH:MM between 09:00 and 19:00, such as 15:30.",
          },
          expectedVersion: {
            type: "integer",
            minimum: 0,
            description: "Current basket version from website_get_exchange_state in this turn.",
          },
        },
      },
      execute: SiteActions.placeDemoHold,
    };
  }

  static placeDemoHold(args) {
    return App.page.placeHold(args);
  }
}

export const registerActions = SiteActions.registerActions;
