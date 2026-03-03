const test = require("node:test");
const assert = require("node:assert/strict");
const { calculateDiscountedTotal } = require("../src/discountEngine");

test("Scenario 1: New customer, large order, Wednesday -> Rule 1 applies", () => {
  const order = {
    customerType: "NEW",
    items: [
      { productId: "A", category: "Electronics", price: 7000 },
      { productId: "B", category: "Home", price: 5000 }
    ],
    orderTotal: 12000,
    dayOfWeek: "WEDNESDAY"
  };

  const result = calculateDiscountedTotal(order);
  assert.equal(result.appliedRule.id, "RULE_1_NEW_CUSTOMER_10_PERCENT");
  assert.equal(result.discount, 1200);
  assert.equal(result.finalPayable, 10800);
});

test("Scenario 2: Regular customer, 12000 order, Friday -> Rule 2 applies", () => {
  const order = {
    customerType: "REGULAR",
    items: [{ productId: "C", category: "Appliances", price: 12000 }],
    orderTotal: 12000,
    dayOfWeek: "FRIDAY"
  };

  const result = calculateDiscountedTotal(order);
  assert.equal(result.appliedRule.id, "RULE_2_ORDER_ABOVE_10000_FLAT_500");
  assert.equal(result.discount, 500);
  assert.equal(result.finalPayable, 11500);
});

test("Scenario 3: Premium customer, 8000 order, Wednesday -> Rule 3 applies", () => {
  const order = {
    customerType: "PREMIUM",
    items: [{ productId: "D", category: "Fashion", price: 8000 }],
    orderTotal: 8000,
    dayOfWeek: "WEDNESDAY"
  };

  const result = calculateDiscountedTotal(order);
  assert.equal(result.appliedRule.id, "RULE_3_WEDNESDAY_5_PERCENT");
  assert.equal(result.discount, 400);
  assert.equal(result.finalPayable, 7600);
});