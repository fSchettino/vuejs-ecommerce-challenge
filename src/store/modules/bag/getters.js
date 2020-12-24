export function totalPrice(state) {
  return state.bag.reduce((total, item) => {
    return (total += parseFloat(item.retail_price.value) * item.quantity);
  }, 0);
}

export function formattedTotalPrice(state) {
  const currency = "€";
  const total = state.bag.reduce((total, item) => {
    return (total += parseFloat(item.retail_price.value) * item.quantity);
  }, 0);

  const totalRounded = total.toFixed(2);

  return `${currency} ${totalRounded}`;
}
