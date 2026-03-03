const RULES = [
  {
    id: "RULE_1_NEW_CUSTOMER_10_PERCENT",
    priority: 1,
    description: "New customers get 10% discount on their first order",
    isApplicable(order) {
      return order.customerType === "NEW";
    },
    calculateDiscount(order) {
      return order.orderTotal * 0.1;
    }
  },
  {
    id: "RULE_2_ORDER_ABOVE_10000_FLAT_500",
    priority: 2,
    description: "Orders above 10000 get flat 500 discount",
    isApplicable(order) {
      return order.orderTotal > 10000;
    },
    calculateDiscount() {
      return 500;
    }
  },
  {
    id: "RULE_3_WEDNESDAY_5_PERCENT",
    priority: 3,
    description: "All Wednesday orders get 5% discount",
    isApplicable(order) {
      return order.dayOfWeek === "WEDNESDAY";
    },
    calculateDiscount(order) {
      return order.orderTotal * 0.05;
    }
  }
];

module.exports = {
  RULES
};