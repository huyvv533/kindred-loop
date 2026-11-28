# KindredLoop — Safety-Gated Neighborhood Family & Kids Gear Exchange

**Live Agentic Website:** https://huyvv533.github.io/kindred-loop/  
**Published Agent Network URL:** `https://huyvv533.github.io/kindred-loop/kindred_loop`  
**Specification Conformance:** Cognizant AI Lab [Worldwide Agentic Web MVP Profile 0.3](https://github.com/cognizant-ai-labs/agentic-web/blob/main/docs/worldwide_agentic_web_mvp_spec.md)

---

## What KindredLoop Does

**KindredLoop** is an open agentic neighborhood marketplace and lending library for steam-sanitized baby and kids gear (strollers, bassinets, travel cribs, mesh carriers, bouncers, high chairs, and balance bikes).

1. **Works 100% Standalone & In-Browser:** Visitors can run the deterministic **Child Age & Weight Fit Calculator**, filter live hub inventory, manage a **7-Day Borrow or Buy-Out Reserve Basket** (tracked with optimistic version concurrency), and place a simulated **48-Hour Neighborhood Hub Hold** with zero server dependencies.
2. **Browser-Executed Neuro-SAN Agent Network (`kindred_loop`):** Powered by the official `nsdeploy` / `agentify-website` browser runtime. Visitors control inference via **Mozilla Otari**, **OpenRouter**, or **Bring-Your-Own-Key (BYOK)**—API keys stay strictly in browser storage and are never sent to KindredLoop or any peer origin.
3. **Cross-Origin Safety Composition (`Recalled?`):** Before reserving gear, `kindred_loop_assistant` can query the independent cross-origin [`Recalled?` Safety Notice Checker](https://chen931222.github.io/recalled/) (`https://chen931222.github.io/recalled/recall_check`) **only after the visitor approves an explicit Consent Card** displaying the destination host (`chen931222.github.io`) and the first 140 characters of the request (with zero personal data).
4. **Callable by Other Agent Websites (`bridge/bridge-actions.js`):**
   - **Shared Reads (`callerOrigins: ["*"]`):** External agent networks can call `get_exchange_state` and `check_child_fit` inside a hidden cross-origin action bridge frame to read public catalog items, model numbers, fit ranges, and hub hours without seeing any visitor's basket.
   - **Shared Write (`callerOrigins: ["https://chen931222.github.io"]`, `confirmsInWindow: true`):** Trusted partner callers can invoke `place_partner_hold`, which opens KindredLoop's own window so the visitor confirms and enters their name directly on KindredLoop's origin.

---

## Published Open Agentic Web Files

| File | Role |
|---|---|
| `agent-manifest.json` | Public agent-site index (`kindred_loop`, front agent `kindred_loop_assistant`, closed `peer_policy`, `allowed_peers`, action catalog) |
| `kindred_loop.hocon` | Canonical Neuro-SAN HOCON source of truth |
| `kindred_loop.network.json` | Resolved data-only portable JSON network artifact built by `build_network.mjs` |
| `links.json` | Peer-network link bindings |
| `agent-mcp.json` & `.well-known/nsdeploy*.json` | Generated discovery metadata |
| `site-actions.js` | Local `website_*` tools (`get_exchange_state`, `check_child_fit`, `add_to_basket`, `set_basket_items`, `place_demo_hold`) |
| `site.js` | Runtime mount, custom human-readable `<dialog>` confirmation for `place_demo_hold`, and accessible Consent Card focus management |
| `bridge/action-bridge.html`, `bridge/agent-manifest.json`, `bridge/bridge-actions.js`, `bridge/hold-window.js` | Cross-origin action bridge for external agent websites |
| `runtime/` | Unmodified `agentify-website` browser runtime |
| `tests/agentified.test.mjs` | 18 automated Node runtime, grounding, dialog, focus, and cross-origin boundary tests |

---

## Local Serving & Official Conformance Verification

Requires **Node.js 22+**. With `SKILL_DIR` pointing to `skills/agentify-website` from [`cognizant-ai-labs/agentic-web`](https://github.com/cognizant-ai-labs/agentic-web):

```bash
# 1. Build and validate network, manifest, grounding rules, and action bridge (0 errors, 0 warnings)
node $SKILL_DIR/scripts/build_network.mjs kindred_loop.hocon --manifest agent-manifest.json --check

# 2. Run the 18 automated Node runtime & security boundary tests
node --test "tests/*.test.mjs"

# 3. Serve locally with CORS headers on public agent artifacts
node $SKILL_DIR/scripts/serve_site.mjs . --port 8080

# 4. Verify live cross-origin caller interoperability
node $SKILL_DIR/scripts/check_partner.mjs http://127.0.0.1:8080/kindred_loop
```

### Privacy & Key Cleanup Note
Your messages and the catalog/basket data read by tools are sent only to the LLM provider you configure in **⚙ AI model settings**. When testing on `localhost` or `127.0.0.1`, select **Delete setup** under **Advanced settings (optional)** and close the tab when finished.
