function totalAvecTva(prix, tva = 0.2) {
  return Math.round(prix * (1 + tva) * 100) / 100;
}
module.exports = { totalAvecTva };
