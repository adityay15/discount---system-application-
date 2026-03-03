# Discount System (Node.js)

Simple backend module to apply discount rules with priority.

## Approach and Design
I used a small rule-engine style design instead of a long if-else chain. Each rule is an object with `isApplicable`, `calculateDiscount`, `priority`, and metadata. The engine sorts rules by priority, picks the first applicable rule, and computes the result.

This keeps business logic modular: adding a new campaign means adding one new rule object, not modifying a large conditional block. The current requirement says only one highest-priority rule should apply, so the engine stops at the first match.

## Extensibility
To add future rules:
1. Add a new rule object in `src/rules.js` with a unique `id` and `priority`.
2. Keep the same rule contract (`isApplicable`, `calculateDiscount`).
3. Add tests for expected priority behavior.

This minimizes regression risk and keeps changes localized.

## Challenges if rules grow to 20+
- Priority conflicts and unclear ownership can create unexpected behavior.
- Rules may overlap heavily, making debugging difficult.
- Performance can degrade if every rule has expensive checks.
- Auditability becomes important (why a specific rule won).

## Improvements for larger scale
- Move rules to a config-driven format with a validation layer.
- Add a decision trace log (evaluated rules + reasons).
- Support rule groups and explicit conflict strategies.
- Add versioned rule sets so marketing can schedule changes safely.

## Run
```bash
npm test
npm start
```

## Expected test scenarios implemented
1. New customer, large order, Wednesday.
2. Regular customer, 12000 order, Friday.
3. Premium customer, 8000 order, Wednesday.