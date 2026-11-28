// KindredLoop Gear Exchange core store, deterministic child-fit rules, and UI bindings.
// Exported as App and App.page so index.html, site-actions.js, site.js and bridge/*
// execute the exact same business logic without duplicating rules.

export class App {
  static HUBS = {
    maple_commons: {
      id: "maple_commons",
      name: "Maple Commons Hub",
      address: "214 Maple Ave, Suite B",
      hours: "09:00–19:00",
    },
    harbor_library: {
      id: "harbor_library",
      name: "Harbor Library Annex",
      address: "88 Quay Street, Ground Floor",
      hours: "09:00–19:00",
    },
    cedar_park: {
      id: "cedar_park",
      name: "Cedar Park Family Co-op",
      address: "502 Cedar Grove Rd",
      hours: "09:00–19:00",
    },
  };

  static GEAR = [
    {
      id: "uppababy-cruz-v2",
      name: "UPPAbaby Cruz V2 Stroller",
      brand: "UPPAbaby",
      modelCode: "CRUZ-V2-2024",
      year: 2024,
      category: "stroller",
      condition: "Like New",
      minMonths: 3,
      maxMonths: 48,
      minKg: 5.5,
      maxKg: 22.7,
      borrow7dUsd: 18,
      buyUsd: 340,
      hub: "maple_commons",
      sanitizedOn: "2026-11-26",
      notes: "Reversible toddler seat,UPF 50+ canopy, dual-action rear suspension.",
    },
    {
      id: "babyzen-yoyo2-travel",
      name: "BABYZEN YOYO2 Cabin Travel Stroller",
      brand: "BABYZEN",
      modelCode: "YOYO2-6PLUS-2023",
      year: 2023,
      category: "stroller",
      condition: "Gently Used",
      minMonths: 6,
      maxMonths: 48,
      minKg: 6.5,
      maxKg: 22.0,
      borrow7dUsd: 15,
      buyUsd: 245,
      hub: "harbor_library",
      sanitizedOn: "2026-11-27",
      notes: "One-hand cabin-size fold (52×44×18 cm) with shoulder strap.",
    },
    {
      id: "snoo-smart-sleeper",
      name: "Happiest Baby SNOO Responsive Bassinet",
      brand: "Happiest Baby",
      modelCode: "SNOO-BASSINET-2024",
      year: 2024,
      category: "sleep",
      condition: "Like New",
      minMonths: 0,
      maxMonths: 6,
      minKg: 2.3,
      maxKg: 11.3,
      borrow7dUsd: 29,
      buyUsd: 590,
      hub: "maple_commons",
      sanitizedOn: "2026-11-27",
      notes: "Includes 3 organic cotton swaddle sacks (S/M/L) and fresh waterproof mesh liner.",
    },
    {
      id: "guava-lotus-travel-crib",
      name: "Guava Family Lotus Travel Crib",
      brand: "Guava Family",
      modelCode: "LOTUS-CRIB-V3",
      year: 2024,
      category: "sleep",
      condition: "Like New",
      minMonths: 0,
      maxMonths: 36,
      minKg: 2.5,
      maxKg: 18.0,
      borrow7dUsd: 14,
      buyUsd: 145,
      hub: "cedar_park",
      sanitizedOn: "2026-11-25",
      notes: "GREENGUARD Gold certified floor-resting mattress with zip side door.",
    },
    {
      id: "ergobaby-omni-breeze",
      name: "Ergobaby Omni Breeze Mesh Carrier",
      brand: "Ergobaby",
      modelCode: "OMNI-BREEZE-2024",
      year: 2024,
      category: "carrier",
      condition: "Like New",
      minMonths: 0,
      maxMonths: 48,
      minKg: 3.2,
      maxKg: 20.4,
      borrow7dUsd: 9,
      buyUsd: 98,
      hub: "harbor_library",
      sanitizedOn: "2026-11-26",
      notes: "SoftFlex breathable mesh, ergonomic M-position hip support, lumbar pad.",
    },
    {
      id: "babybjorn-bouncer-bliss",
      name: "BabyBjörn Bouncer Bliss Cotton",
      brand: "BabyBjörn",
      modelCode: "BLISS-QUILTED-2024",
      year: 2024,
      category: "carrier",
      condition: "Like New",
      minMonths: 0,
      maxMonths: 24,
      minKg: 3.5,
      maxKg: 13.0,
      borrow7dUsd: 10,
      buyUsd: 115,
      hub: "maple_commons",
      sanitizedOn: "2026-11-27",
      notes: "Natural ergonomic rocking with 3 recline positions; freshly laundered cover.",
    },
    {
      id: "stokke-tripp-trapp",
      name: "Stokke Tripp Trapp Beechwood High Chair + Baby Set",
      brand: "Stokke",
      modelCode: "TRIPP-TRAPP-BS2",
      year: 2023,
      category: "mobility",
      condition: "Gently Used",
      minMonths: 6,
      maxMonths: 60,
      minKg: 7.0,
      maxKg: 30.0,
      borrow7dUsd: 14,
      buyUsd: 195,
      hub: "cedar_park",
      sanitizedOn: "2026-11-24",
      notes: "Depth- and height-adjustable seat + footplate with 5-point harness.",
    },
    {
      id: "woom-1-balance-bike",
      name: "woom ORIGINAL 1 Ultralight Balance Bike (12-inch)",
      brand: "woom",
      modelCode: "WOOM-1-12IN-2024",
      year: 2024,
      category: "mobility",
      condition: "Like New",
      minMonths: 18,
      maxMonths: 42,
      minKg: 10.0,
      maxKg: 25.0,
      borrow7dUsd: 12,
      buyUsd: 165,
      hub: "cedar_park",
      sanitizedOn: "2026-11-26",
      notes: "3.0 kg aluminum frame, child-proportioned rear handbrake, steering limiter.",
    },
  ];

  static money(usd) {
    return `$${Number(usd).toFixed(2)}`;
  }

  static today() {
    const raw = globalThis.__KINDRED_PINNED_NOW
      ? new Date(globalThis.__KINDRED_PINNED_NOW)
      : new Date();
    const pad = (n) => String(n).padStart(2, "0");
    return {
      date: `${raw.getFullYear()}-${pad(raw.getMonth() + 1)}-${pad(raw.getDate())}`,
      time: `${pad(raw.getHours())}:${pad(raw.getMinutes())}`,
    };
  }

  static catalogState() {
    return App.GEAR.map((item) => ({
      ...item,
      borrow7dDisplay: App.money(item.borrow7dUsd),
      buyDisplay: App.money(item.buyUsd),
      hubName: App.HUBS[item.hub].name,
    }));
  }

  static evaluateChildFit(childMonths, childKg) {
    const months = Number(childMonths);
    const kg = Number(childKg);
    if (!Number.isFinite(months) || months < 0 || months > 72) {
      return { ok: false, reason: "Child age must be between 0 and 72 months.", field: "childMonths" };
    }
    if (!Number.isFinite(kg) || kg < 2 || kg > 30) {
      return { ok: false, reason: "Child weight must be between 2.0 kg and 30.0 kg.", field: "childKg" };
    }
    const compatible = [];
    const excluded = [];
    for (const item of App.GEAR) {
      const reasons = [];
      if (months < item.minMonths) {
        reasons.push(`minimum age is ${item.minMonths} mo (child is ${months} mo)`);
      }
      if (months > item.maxMonths) {
        reasons.push(`maximum age is ${item.maxMonths} mo (child is ${months} mo)`);
      }
      if (kg < item.minKg) {
        reasons.push(`minimum weight is ${item.minKg} kg (child is ${kg} kg)`);
      }
      if (kg > item.maxKg) {
        reasons.push(`maximum weight is ${item.maxKg} kg (child is ${kg} kg)`);
      }
      if (reasons.length === 0) {
        compatible.push({
          id: item.id,
          name: item.name,
          category: item.category,
          borrow7dDisplay: App.money(item.borrow7dUsd),
          buyDisplay: App.money(item.buyUsd),
          fitRange: `${item.minMonths}–${item.maxMonths} mo, ${item.minKg}–${item.maxKg} kg`,
        });
      } else {
        excluded.push({
          id: item.id,
          name: item.name,
          reason: reasons.join("; "),
        });
      }
    }
    return {
      ok: true,
      childMonths: months,
      childKg: kg,
      compatibleCount: compatible.length,
      compatible,
      excluded,
    };
  }

  static checkLines(items) {
    if (!Array.isArray(items) || items.length === 0) {
      return { ok: false, reason: "Choose at least one gear item.", field: "items" };
    }
    const byId = new Map(App.GEAR.map((g) => [g.id, g]));
    for (const line of items) {
      if (!line || !byId.has(line.id)) {
        return { ok: false, reason: `Unknown gear id "${line?.id}".`, field: "items" };
      }
      if (!["borrow", "buy"].includes(line.mode)) {
        return { ok: false, reason: "Each line mode must be borrow or buy.", field: "items" };
      }
      if (!Number.isInteger(line.quantity) || line.quantity < 1 || line.quantity > 5) {
        return { ok: false, reason: "Each gear quantity must be between 1 and 5.", field: "items" };
      }
    }
    return null;
  }

  static checkPickupTime(rawTime) {
    const trimmed = String(rawTime || "").trim();
    if (!trimmed) {
      return { ok: true, label: "Today (within 2 hours, before 19:00)" };
    }
    const match = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(trimmed);
    if (!match) {
      return {
        ok: false,
        reason: "Pickup time must use 24-hour HH:MM format, such as 15:30.",
        field: "pickupTime",
      };
    }
    const minutes = Number(match[1]) * 60 + Number(match[2]);
    if (minutes < 9 * 60 || minutes > 19 * 60) {
      return {
        ok: false,
        reason: "Neighborhood hubs are open from 09:00 to 19:00. Pick a time in that window.",
        field: "pickupTime",
      };
    }
    return { ok: true, label: trimmed };
  }

  static factsIn(doc) {
    const partnerLink = doc.getElementById("partner-recalled-link");
    const hours = doc.getElementById("facts-hours");
    const phone = doc.getElementById("facts-phone");
    const sanitization = doc.getElementById("policy-sanitization");
    const holdRule = doc.getElementById("policy-hold");
    const boundaries = doc.getElementById("facts-boundaries");
    return {
      hubHours: hours?.textContent?.trim() || "09:00–19:00",
      hubPhone: phone?.textContent?.trim() || "(555) 019-4820",
      sanitizationStandard: sanitization?.textContent?.trim() || "105°C Steam + 14-Point Check",
      holdPolicy: holdRule?.textContent?.trim() || "Free 48-Hour Hub Hold • Pay In-Person Only",
      boundaries: boundaries?.textContent?.trim() || "",
      hubs: Object.values(App.HUBS),
      partners: [
        {
          name: "Recalled? Safety Notice Checker",
          purpose: "Official U.S. CPSC and Health Canada baby & kids gear recall notice search",
          url: partnerLink?.getAttribute("href") || "https://chen931222.github.io/recalled/",
        },
      ],
    };
  }

  static holdFrom(checked, sequence = 1) {
    return {
      ok: true,
      holdId: `KL-${String(1040 + sequence)}`,
      parentName: checked.parentName,
      pickupHub: checked.pickupHub,
      pickupHubName: checked.pickupHubName,
      pickupAddress: checked.pickupAddress,
      pickupWhen: checked.pickupWhen,
      items: checked.items,
      total: checked.total,
      note: "Simulated 48-hour hub hold confirmed. No online payment was collected.",
    };
  }

  constructor(doc) {
    this.doc = doc;
    this.basket = new Map();
    this.version = 0;
    this.holdCount = 0;
    this.latestHold = null;
    this.activeFit = null;
    this.activeCategory = "all";
  }

  catalogIds() {
    return App.GEAR.map((g) => g.id);
  }

  hubIds() {
    return Object.keys(App.HUBS);
  }

  clearBasket() {
    this.basket.clear();
    this.version += 1;
    this.renderBasket();
  }

  basketLines() {
    const byId = new Map(App.GEAR.map((g) => [g.id, g]));
    const lines = [];
    for (const [id, entry] of this.basket.entries()) {
      const gear = byId.get(id);
      if (!gear || entry.quantity <= 0) continue;
      const unitUsd = entry.mode === "buy" ? gear.buyUsd : gear.borrow7dUsd;
      const lineUsd = unitUsd * entry.quantity;
      lines.push({
        id: gear.id,
        name: gear.name,
        mode: entry.mode,
        modeLabel: entry.mode === "buy" ? "Buy-out" : "7-day borrow",
        quantity: entry.quantity,
        unitUsd,
        lineUsd,
        lineTotal: App.money(lineUsd),
      });
    }
    return lines;
  }

  basketTotalUsd() {
    let sum = 0;
    for (const line of this.basketLines()) {
      sum += line.lineUsd;
    }
    return sum;
  }

  getState() {
    const lines = this.basketLines();
    let totalItems = 0;
    for (const line of lines) totalItems += line.quantity;
    return {
      today: App.today(),
      catalog: App.catalogState(),
      basket: {
        version: this.version,
        totalItems,
        totalUsd: this.basketTotalUsd(),
        totalDisplay: App.money(this.basketTotalUsd()),
        lines,
      },
      latestHold: this.latestHold,
      pageFacts: App.factsIn(this.doc),
    };
  }

  addItem(id, mode = "borrow", quantity = 1) {
    const gear = App.GEAR.find((g) => g.id === id);
    if (!gear) {
      return { ok: false, reason: `No gear item has id "${id}".`, field: "id" };
    }
    if (!["borrow", "buy"].includes(mode)) {
      return { ok: false, reason: "Mode must be borrow or buy.", field: "mode" };
    }
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 5) {
      return { ok: false, reason: "Quantity must be an integer from 1 to 5.", field: "quantity" };
    }
    const prev = this.basket.get(id);
    const nextQty = (prev && prev.mode === mode ? prev.quantity : 0) + quantity;
    if (nextQty > 5) {
      return { ok: false, reason: "Maximum 5 units of the same item per hold.", field: "quantity" };
    }
    this.basket.set(id, { mode, quantity: nextQty });
    this.version += 1;
    this.renderBasket();
    return { ok: true, basket: this.getState().basket };
  }

  setItems(items) {
    if (!Array.isArray(items) || items.length === 0) {
      return { ok: false, reason: "Provide at least one basket line to update.", field: "items" };
    }
    const byId = new Map(App.GEAR.map((g) => [g.id, g]));
    for (const line of items) {
      if (!line || !byId.has(line.id)) {
        return { ok: false, reason: `No gear item has id "${line?.id}".`, field: "items" };
      }
      if (!["borrow", "buy"].includes(line.mode)) {
        return { ok: false, reason: "Mode must be borrow or buy.", field: "items" };
      }
      if (!Number.isInteger(line.quantity) || line.quantity < 0 || line.quantity > 5) {
        return { ok: false, reason: "Quantity must be between 0 and 5.", field: "items" };
      }
    }
    for (const line of items) {
      if (line.quantity === 0) {
        this.basket.delete(line.id);
      } else {
        this.basket.set(line.id, { mode: line.mode, quantity: line.quantity });
      }
    }
    this.version += 1;
    this.renderBasket();
    return { ok: true, basket: this.getState().basket };
  }

  checkHold(args) {
    if (!args || typeof args !== "object") {
      return { ok: false, reason: "Hold details are missing.", field: "parentName" };
    }
    if (args.expectedVersion !== this.version) {
      return {
        ok: false,
        reason: `Your reserve basket changed (expected version ${args.expectedVersion}, current version ${this.version}). Read the latest basket state first.`,
        field: "expectedVersion",
      };
    }
    const lines = this.basketLines();
    if (lines.length === 0) {
      return {
        ok: false,
        reason: "Your reserve basket is empty. Add at least one gear item before placing a hold.",
        field: "items",
      };
    }
    const parentName = String(args.parentName || "").trim();
    if (!parentName) {
      return {
        ok: false,
        reason: "Enter the parent or caregiver name for the pickup tag.",
        field: "parentName",
      };
    }
    const hub = App.HUBS[args.pickupHub];
    if (!hub) {
      return {
        ok: false,
        reason: "Choose one of Maple Commons Hub, Harbor Library Annex, or Cedar Park Family Co-op.",
        field: "pickupHub",
      };
    }
    const timeCheck = App.checkPickupTime(args.pickupTime);
    if (!timeCheck.ok) {
      return timeCheck;
    }
    return {
      ok: true,
      parentName,
      pickupHub: hub.id,
      pickupHubName: hub.name,
      pickupAddress: hub.address,
      pickupWhen: timeCheck.label,
      items: lines,
      total: App.money(this.basketTotalUsd()),
    };
  }

  placeHold(args) {
    const checked = this.checkHold(args);
    if (!checked.ok) {
      return { ok: false, reason: checked.reason, field: checked.field };
    }
    this.holdCount += 1;
    const hold = App.holdFrom(checked, this.holdCount);
    this.latestHold = hold;
    this.basket.clear();
    this.version += 1;
    this.renderBasket();
    this.renderReceipt(hold);
    return hold;
  }

  renderCatalog() {
    const grid = this.doc.getElementById("catalog-grid");
    if (typeof grid.replaceChildren === "function") {
      grid.replaceChildren();
    } else {
      grid.children = [];
    }
    const fitExcludedMap = new Map();
    if (this.activeFit && this.activeFit.ok) {
      for (const ex of this.activeFit.excluded) {
        fitExcludedMap.set(ex.id, ex.reason);
      }
    }
    for (const item of App.GEAR) {
      if (this.activeCategory !== "all" && item.category !== this.activeCategory) {
        continue;
      }
      const card = this.doc.createElement("article");
      const exReason = fitExcludedMap.get(item.id);
      card.className = exReason ? "gear-card fit-excluded" : "gear-card";

      const top = this.doc.createElement("div");
      top.className = "gear-top";
      const cat = this.doc.createElement("span");
      cat.className = "gear-cat";
      cat.textContent = item.category;
      const grade = this.doc.createElement("span");
      grade.className = "gear-grade";
      grade.textContent = `${item.condition} • ${item.year}`;
      top.append(cat, grade);

      const title = this.doc.createElement("h3");
      title.textContent = item.name;

      const meta = this.doc.createElement("p");
      meta.className = "gear-meta";
      meta.textContent = `${item.notes} (Model ${item.modelCode}, sanitized ${item.sanitizedOn})`;

      const specs = this.doc.createElement("div");
      specs.className = "gear-specs";
      const s1 = this.doc.createElement("span");
      s1.textContent = `Age: ${item.minMonths}–${item.maxMonths} mo`;
      const s2 = this.doc.createElement("span");
      s2.textContent = `Weight: ${item.minKg}–${item.maxKg} kg`;
      const s3 = this.doc.createElement("span");
      s3.textContent = `Hub: ${App.HUBS[item.hub].name}`;
      const s4 = this.doc.createElement("span");
      s4.textContent = `7d: ${App.money(item.borrow7dUsd)} | Buy: ${App.money(item.buyUsd)}`;
      specs.append(s1, s2, s3, s4);

      const fitNote = this.doc.createElement("p");
      fitNote.className = "gear-fit-note";
      fitNote.textContent = exReason
        ? `Outside fit range: ${exReason}`
        : "✓ Fits selected age & weight window";

      const actions = this.doc.createElement("div");
      actions.className = "gear-actions";
      const borrowBtn = this.doc.createElement("button");
      borrowBtn.type = "button";
      borrowBtn.className = "btn-primary";
      borrowBtn.textContent = `Borrow 7d (${App.money(item.borrow7dUsd)})`;
      borrowBtn.addEventListener("click", () => {
        this.addItem(item.id, "borrow", 1);
      });
      const buyBtn = this.doc.createElement("button");
      buyBtn.type = "button";
      buyBtn.className = "btn-ghost";
      buyBtn.textContent = `Buy-out (${App.money(item.buyUsd)})`;
      buyBtn.addEventListener("click", () => {
        this.addItem(item.id, "buy", 1);
      });
      actions.append(borrowBtn, buyBtn);

      card.append(top, title, meta, specs, fitNote, actions);
      grid.append(card);
    }
  }

  renderBasket() {
    const lines = this.basketLines();
    let count = 0;
    for (const line of lines) count += line.quantity;
    this.doc.getElementById("basket-count").textContent = String(count);
    this.doc.getElementById("basket-version").textContent = String(this.version);
    this.doc.getElementById("basket-total").textContent = App.money(this.basketTotalUsd());
    this.doc.getElementById("basket-empty").hidden = lines.length > 0;
    this.doc.getElementById("basket-clear-btn").hidden = lines.length === 0;

    const list = this.doc.getElementById("basket-list");
    if (typeof list.replaceChildren === "function") {
      list.replaceChildren();
    } else {
      list.children = [];
    }
    for (const line of lines) {
      const li = this.doc.createElement("li");
      const label = this.doc.createElement("span");
      label.textContent = `${line.quantity} × ${line.name} (${line.modeLabel})`;
      const right = this.doc.createElement("span");
      right.textContent = line.lineTotal;
      li.append(label, right);
      list.append(li);
    }
  }

  renderReceipt(hold) {
    const box = this.doc.getElementById("hold-receipt");
    box.hidden = false;
    this.doc.getElementById("receipt-id").textContent = hold.holdId;
    this.doc.getElementById("receipt-details").textContent =
      `${hold.parentName} • ${hold.pickupHubName} at ${hold.pickupWhen} • Total at desk: ${hold.total}`;
  }

  bindUi() {
    this.renderCatalog();
    this.renderBasket();

    const fitForm = this.doc.getElementById("fit-form");
    fitForm.addEventListener("submit", (event) => {
      event.preventDefault?.();
      const months = Number(this.doc.getElementById("fit-months").value);
      const kg = Number(this.doc.getElementById("fit-kg").value);
      this.activeCategory = this.doc.getElementById("category-filter").value || "all";
      const res = App.evaluateChildFit(months, kg);
      const summary = this.doc.getElementById("fit-summary");
      if (!res.ok) {
        summary.textContent = res.reason;
        return;
      }
      this.activeFit = res;
      summary.textContent = `Fit check (${res.childMonths} mo, ${res.childKg} kg): ${res.compatibleCount} of ${App.GEAR.length} gear items match manufacturer limits.`;
      this.renderCatalog();
    });

    this.doc.getElementById("fit-reset-btn").addEventListener("click", () => {
      this.activeFit = null;
      this.activeCategory = "all";
      this.doc.getElementById("category-filter").value = "all";
      this.doc.getElementById("fit-summary").textContent =
        "Showing all 8 inspected gear items across 3 neighborhood hubs.";
      this.renderCatalog();
    });

    this.doc.getElementById("category-filter").addEventListener("change", () => {
      this.activeCategory = this.doc.getElementById("category-filter").value || "all";
      this.renderCatalog();
    });

    this.doc.getElementById("basket-clear-btn").addEventListener("click", () => {
      this.clearBasket();
    });

    const holdForm = this.doc.getElementById("hold-form");
    holdForm.addEventListener("submit", (event) => {
      event.preventDefault?.();
      const err = this.doc.getElementById("hold-error");
      const res = this.placeHold({
        parentName: this.doc.getElementById("hold-name").value,
        pickupHub: this.doc.getElementById("hold-hub").value,
        pickupTime: this.doc.getElementById("hold-time").value,
        expectedVersion: this.version,
      });
      if (!res.ok) {
        err.textContent = res.reason;
        err.hidden = false;
        return;
      }
      err.hidden = true;
      this.doc.getElementById("hold-name").value = "";
    });

    this.doc.getElementById("preview-consent-btn").addEventListener("click", async () => {
      const feedback = this.doc.getElementById("preview-feedback");
      const engine = globalThis.window?.__nsweb?.engine;
      if (!engine?.onConsent) {
        feedback.textContent = "Assistant runtime still loading…";
        return;
      }
      this.doc.getElementById("assistant")?.scrollIntoView?.({ behavior: "smooth" });
      const decision = await engine.onConsent({
        kind: "network",
        peerLabel: "Recalled? Safety Notice Checker",
        peerOrigin: "chen931222.github.io",
        requestText: "Check UPPAbaby Cruz V2 stroller (model CRUZ-V2-2024) against CPSC & Health Canada recall notices.",
        est: { totalTokens: 210, costText: null },
      });
      feedback.textContent = `Consent card decision recorded: "${decision}" (preview only—nothing sent).`;
    });

    this.doc.getElementById("preview-hold-btn").addEventListener("click", async () => {
      const feedback = this.doc.getElementById("preview-feedback");
      const engine = globalThis.window?.__nsweb?.engine;
      if (!engine?.onActionConfirm) {
        feedback.textContent = "Assistant runtime still loading…";
        return;
      }
      if (this.basketLines().length === 0) {
        this.addItem("uppababy-cruz-v2", "borrow", 1);
      }
      const approved = await engine.onActionConfirm([
        {
          action: "place_demo_hold",
          description: "Place a 48-hour hub pickup hold",
          origin: globalThis.location?.origin || "http://localhost:8080",
          effect: "irreversible",
          arguments: {
            parentName: "Minh Tran",
            pickupHub: "maple_commons",
            pickupTime: "15:30",
            expectedVersion: this.version,
          },
        },
      ]);
      feedback.textContent = approved
        ? "Irreversible hold dialog confirmed (preview check)."
        : "Irreversible hold dialog declined—basket left unchanged.";
    });
  }
}

App.page = new App(document);
if (typeof window !== "undefined") {
  App.page.bindUi();
}
