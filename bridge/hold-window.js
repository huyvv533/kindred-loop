// Cross-site 48-hour hub hold window shared with exact trusted partner origins.
// Opens in KindredLoop's own window so the visitor enters their name directly here;
// the calling partner site receives only the hold reference code, items, hub and total.
import { App } from "../script.js";

export class HoldWindow {
  static CALLERS = [
    "https://chen931222.github.io",
  ];

  static definition() {
    return {
      name: "place_partner_hold",
      description: "Open KindredLoop's hold window to reserve one or more gear items for 48 hours at a neighborhood hub. Use gear ids from get_exchange_state. Never ask the visitor for their name or phone number in chat—they type their name directly inside KindredLoop's window.",
      effect: "irreversible",
      availability: "bridge",
      callerOrigins: HoldWindow.CALLERS,
      confirmsInWindow: true,
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["items"],
        properties: {
          items: {
            type: "array",
            minItems: 1,
            maxItems: App.GEAR.length,
            description: "Gear items to place on 48-hour hold.",
            items: {
              type: "object",
              additionalProperties: false,
              required: ["id", "mode", "quantity"],
              properties: {
                id: {
                  type: "string",
                  enum: App.GEAR.map((g) => g.id),
                  description: "Gear id from get_exchange_state.",
                },
                mode: {
                  type: "string",
                  enum: ["borrow", "buy"],
                  description: "Borrow (7-day) or buy.",
                },
                quantity: {
                  type: "integer",
                  minimum: 1,
                  maximum: 5,
                  description: "Units to reserve.",
                },
              },
            },
          },
          pickupHub: {
            type: "string",
            enum: Object.keys(App.HUBS),
            description: "Optional preferred pickup hub.",
          },
        },
      },
      execute: HoldWindow.openHold,
    };
  }

  static openHold(args, context) {
    const refused = App.checkLines(args.items);
    if (refused !== null) {
      return refused;
    }
    const page = Object.create(App.prototype);
    page.basket = new Map();
    for (const line of args.items) {
      page.basket.set(line.id, { mode: line.mode, quantity: line.quantity });
    }
    page.version = 0;
    const callerHost = HoldWindow.hostOf(context?.callerOrigin);
    return new Promise((resolve) => {
      document.title = "Reserve at KindredLoop Gear Exchange";
      const sheet = document.createElement("link");
      sheet.rel = "stylesheet";
      sheet.href = new URL("../styles.css", import.meta.url).href;
      document.head.append(sheet);

      const main = document.createElement("main");
      main.className = "shell";
      const card = document.createElement("section");
      card.className = "panel-card";

      const title = document.createElement("h1");
      title.textContent = "Confirm 48-Hour KindredLoop Hub Hold";
      const note = document.createElement("p");
      note.textContent = `Requested from ${callerHost}. Enter your name here—only the hold code and gear summary return to ${callerHost}.`;

      const form = document.createElement("form");
      const nameInput = document.createElement("input");
      nameInput.name = "parentName";
      nameInput.placeholder = "Parent or caregiver name";
      const hubSelect = document.createElement("select");
      hubSelect.name = "pickupHub";
      for (const hub of Object.values(App.HUBS)) {
        const opt = document.createElement("option");
        opt.value = hub.id;
        opt.textContent = `${hub.name} (${hub.hours})`;
        hubSelect.append(opt);
      }
      if (args.pickupHub && App.HUBS[args.pickupHub]) {
        hubSelect.value = args.pickupHub;
      }
      const err = document.createElement("p");
      err.className = "field-error";
      err.hidden = true;

      const submitBtn = document.createElement("button");
      submitBtn.type = "submit";
      submitBtn.className = "btn-primary";
      submitBtn.textContent = "Reserve 48-hour hold";
      const cancelBtn = document.createElement("button");
      cancelBtn.type = "button";
      cancelBtn.className = "btn-ghost";
      cancelBtn.textContent = "Do not reserve";

      form.append(nameInput, hubSelect, err, submitBtn, cancelBtn);
      card.append(title, note, form);
      main.append(card);
      document.body.append(main);

      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const checked = page.checkHold({
          parentName: nameInput.value,
          pickupHub: hubSelect.value,
          pickupTime: "15:30",
          expectedVersion: page.version,
        });
        if (!checked.ok) {
          err.textContent = checked.reason;
          err.hidden = false;
          return;
        }
        const hold = App.holdFrom(checked, 1);
        resolve({
          ok: true,
          holdId: hold.holdId,
          pickupHubName: hold.pickupHubName,
          pickupWhen: hold.pickupWhen,
          items: hold.items,
          total: hold.total,
        });
      });

      cancelBtn.addEventListener("click", () => {
        resolve({ ok: false, reason: "The visitor declined in KindredLoop's hold window." });
      });
    });
  }

  static hostOf(origin) {
    try {
      return new URL(origin).host;
    } catch {
      return "partner site";
    }
  }
}
