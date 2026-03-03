const { RULES } = require("./rules");

const CUSTOMER_TYPES = new Set(["NEW", "REGULAR", "PREMIUM"]);
const DAYS = new Set([
  "MONDAY",
  "TUESDAY",
  "WEDNESDAY",
  "THURSDAY",
  "FRIDAY",
  "SATURDAY",
  "SUNDAY"
]);

function roundToTwo(value) {
  return Math.round(value * 100) / 100;
}

function validateOrder(order) {
  if (!order || typeof order !== "object") {
    throw new Error("Order must be an object.");
  }

  if (!CUSTOMER_TYPES.has(order.customerType)) {
    throw new Error("customerType must be one of NEW, REGULAR, PREMIUM.");
  }

  if (!Array.isArray(order.items)) {
    throw new Error("items must be an array.");
  }

  if (!DAYS.has(order.dayOfWeek)) {
    throw new Error("dayOfWeek must be between MONDAY and SUNDAY.");
  }

  if (typeof order.orderTotal !== "number" || Number.isNaN(order.orderTotal) || order.orderTotal < 0) {
    throw new Error("orderTotal must be a non-negative number.");
  }

  for (const item of order.items) {
    if (!item || typeof item !== "object") {
      throw new Error("Each item must be an object.");
    }

    if (typeof item.productId !== "string" || item.productId.length === 0) {
      throw new Error("Each item must include productId.");
    }

    if (typeof item.category !== "string" || item.category.length === 0) {
      throw new Error("Each item must include category.");
    }

    if (typeof item.price !== "number" || Number.isNaN(item.price) || item.price < 0) {
      throw new Error("Each item price must be a non-negative number.");
    }
  }
}

function calculateDiscountedTotal(order, rules = RULES) {
  validateOrder(order);

  const sortedRules = [...rules].sort((a, b) => a.priority - b.priority);
  const appliedRule = sortedRules.find((rule) => rule.isApplicable(order)) || null;

  const rawDiscount = appliedRule ? appliedRule.calculateDiscount(order) : 0;
  const boundedDiscount = Math.min(Math.max(rawDiscount, 0), order.orderTotal);

  const discount = roundToTwo(boundedDiscount);
  const finalPayable = roundToTwo(order.orderTotal - discount);

  return {
    originalTotal: roundToTwo(order.orderTotal),
    discount,
    finalPayable,
    appliedRule: appliedRule
      ? {
          id: appliedRule.id,
          priority: appliedRule.priority,
          description: appliedRule.description
        }
      : null
  };
}

module.exports = {
  calculateDiscountedTotal,
  validateOrder
};