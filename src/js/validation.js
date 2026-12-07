const nameRegex = /\S/;
const priceRegex = /^[0-9]+([.,][0-9]{1,2})?$/;
const quantityRegex = /^[0-9]+$/;

export function validatePlantName(name) {
  if (!nameRegex.test(name)) {
    return "Le nom de la plante est obligatoire.";
  }

  return "";
}
export function validatePlantPrice(price) {
  if (!priceRegex.test(price)) {
    return "Veuillez saisir un prix valide et positif.";
  }

  return "";
}

export function validatePlantQuantity(quantity) {
  if (!quantityRegex.test(quantity)) {
    return "Veuillez saisir une quantité entière positive.";
  }

  return "";
}
