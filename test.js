const newPow = (base, exponent) => {
  if (exponent === 0) return 1;
  if (exponent < 0) return 1 / newPow(base, -exponent);
  return base * newPow(base, exponent - 1);
};
