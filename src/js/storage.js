const STORAGE_KEY = "floraDesk";

export function loadStorage() {
  const data = localStorage.getItem(STORAGE_KEY);

  if (data) {
    return JSON.parse(data);
  } else {
    return null;
  }
}

export function setStorage(plants, city) {
  const data = {
    plants: plants,
    city: city,
  };

  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}
