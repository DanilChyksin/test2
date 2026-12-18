const powPow = (base, exponent) => {
  if (exponent === 0) return 1;
  if (exponent < 0) return 1 / powPow(base, -exponent);
  return base * powPow(base, exponent - 1);
};
