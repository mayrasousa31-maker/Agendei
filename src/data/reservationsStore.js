let reservations = [];

export const addReservation = (newReservation) => {
  reservations.push(newReservation);
};

export const getReservations = () => {
  return reservations;
};