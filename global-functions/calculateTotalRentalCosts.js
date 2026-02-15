const calculateTotalRentalCosts = Variables => {
  const orders = Variables?.ONGOING_ORDER_DATA?._vehicle_rental_of_order;

  if (!Array.isArray(orders)) {
    console.error('Error: orders is not an array or is undefined');
    console.error('Received orders:', orders);
    return null;
  }

  const totals = orders.reduce(
    (acc, order) => {
      const cost = order.cost / 100; // Convert to dollars
      const tax = (cost * 8.25) / 108.25;
      const vehicleCost = cost - tax;
      const insurance = order.insurance / 100; // Convert to dollars
      const damageFee = order.damage_cost / 100; // Convert to dollars

      acc.totalVehicleCost += vehicleCost;
      acc.totalTax += tax;
      acc.totalInsurance += insurance;
      acc.totalDamageFee += damageFee;

      return acc;
    },
    {
      totalVehicleCost: 0,
      totalTax: 0,
      totalInsurance: 0,
      totalDamageFee: 0,
    }
  );

  const totalCalculatedCost =
    totals.totalVehicleCost +
    totals.totalTax +
    totals.totalInsurance +
    totals.totalDamageFee;

  return {
    totalVehicleCost: totals.totalVehicleCost.toFixed(2),
    totalTax: totals.totalTax.toFixed(2),
    totalInsurance: totals.totalInsurance.toFixed(2),
    totalDamageFee: totals.totalDamageFee.toFixed(2),
    totalCalculatedCost: totalCalculatedCost.toFixed(2),
  };
};

export default calculateTotalRentalCosts;
