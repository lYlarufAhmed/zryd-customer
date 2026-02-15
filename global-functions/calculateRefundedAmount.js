const calculateRefundedAmount = rides => {
  const refundedTotal = rides
    .filter(ride => ride.refunded === true)
    .reduce((total, ride) => total + ride.cost, 0);

  return refundedTotal;
};

export default calculateRefundedAmount;
