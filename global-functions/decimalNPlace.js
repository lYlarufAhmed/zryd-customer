const decimalNPlace = (val, nPlace) => {
  return Number(val).toFixed(nPlace || 2);
};

export default decimalNPlace;
