const { calculateDiscountedTotal } = require("./discountEngine");

const sampleOrders = [
  {
    name: "Scenario 1: New customer, large order, Wednesday",
    order: {
      customerType: "NEW",
      items: [
        { productId: "P1", category: "Electronics", price: 7000 },
        { productId: "P2", category: "Home", price: 5000 }
      ],
      orderTotal: 12000,
      dayOfWeek: "WEDNESDAY"
    }
  },
  {
    name: "Scenario 2: Regular customer, 12000 order, Friday",
    order: {
      customerType: "REGULAR",
      items: [
        { productId: "P3", category: "Books", price: 6000 },
        { productId: "P4", category: "Sports", price: 6000 }
      ],
      orderTotal: 12000,
      dayOfWeek: "FRIDAY"
    }
  },
  {
    name: "Scenario 3: Premium customer, 8000 order, Wednesday",
    order: {
      customerType: "PREMIUM",
      items: [
        { productId: "P5", category: "Fashion", price: 5000 },
        { productId: "P6", category: "Beauty", price: 3000 }
      ],
      orderTotal: 8000,
      dayOfWeek: "WEDNESDAY"
    }
  }
];

for (const scenario of sampleOrders) {
  const result = calculateDiscountedTotal(scenario.order);
  console.log(`\n${scenario.name}`);
  console.log(result);
}