const calculateCostForDetails = (Variables, orders) => {
  if (!orders || orders.length === 0) {
    return {
      totalVehicleCost: 0,
      totalTax: 0,
      totalInsurance: 0,
      totalDamageFee: 0,
      totalOverDue: 0,
      totalCalculatedCost: 0,
    };
  }

  const totals = orders.reduce(
    (acc, order) => {
      let vehicleCost = order.cost_without_tax / 100;

      // Calculate the tax on the vehicle cost
      let tax = (order.cost - order.cost_without_tax) / 100;

      // Damage fee in dollars
      let damageFee = order.damage_cost_without_tax / 100;

      // Insurance cost in dollars
      let insurance = order.insurance / 100;

      // Extra (overdue) cost and related tax
      let overDue = order.ex_cost_without_tax / 100;
      let ex_tax = (order.ex_cost - order.ex_cost_without_tax) / 100;
      let dam_tax = (order.damage_cost - order.damage_cost_without_tax) / 100;
      tax += ex_tax + dam_tax + insurance * Variables.TAX_RAT; // Add overdue tax to the total tax
      // Add everything up
      acc.totalVehicleCost += vehicleCost;
      acc.totalTax += tax;
      acc.totalInsurance += insurance;
      acc.totalDamageFee += damageFee;
      acc.totalOverDue += overDue;

      return acc;
    },
    {
      totalVehicleCost: 0,
      totalTax: 0,
      totalInsurance: 0,
      totalDamageFee: 0,
      totalOverDue: 0,
    }
  );

  // Calculate the total calculated cost
  const totalCalculatedCost =
    totals.totalVehicleCost +
    totals.totalTax +
    totals.totalInsurance +
    totals.totalDamageFee +
    totals.totalOverDue;

  return {
    totalVehicleCost: totals.totalVehicleCost.toFixed(2),
    totalTax: totals.totalTax.toFixed(2),
    totalInsurance: totals.totalInsurance.toFixed(2),
    totalDamageFee: totals.totalDamageFee.toFixed(2),
    totalOverDue: totals.totalOverDue.toFixed(2),
    totalCalculatedCost: totalCalculatedCost.toFixed(2),
  };
};

export default calculateCostForDetails;
