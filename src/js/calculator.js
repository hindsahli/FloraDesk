export function references(allPlants) {
  return allPlants.length;
}

export function unites(allPlants) {
  let total = 0;
  for (let i = 0; i < allPlants.length; i++) {
    total = total + allPlants[i].quantity;
  }
  return total;
}

export function inventaire(allPlants) {
  let total = 0;
  for (let i = 0; i < allPlants.length; i++) {
    total = total + allPlants[i].quantity * allPlants[i].price;
  }
  return total.toFixed(2) + " MAD";
}
