const pow = (base, exponent) => {
  if (exponent === 0) return 1;
  if (exponent < 0) return 1 / pow(base, -exponent);
  return base * pow(base, exponent - 1);
};
