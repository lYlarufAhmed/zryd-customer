const totalAfterRefund = (prevTotal, refundedAmount) => {
  return (prevTotal - refundedAmount).toFixed(2);
};

export default totalAfterRefund;
