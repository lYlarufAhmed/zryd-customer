const calculateRefund = (rentals, rentalIds) => {
  const calc = (rentals, rentalIds) => {
    return rentals
      .filter(rental => rentalIds.includes(rental.id))
      .reduce((total, rental) => total + rental.cost + rental.insurance, 0);
  };

  const refund = calc(rentals, rentalIds);
  const refundToDoller = refund / 100;

  return refundToDoller.toFixed(2);
};

export default calculateRefund;
