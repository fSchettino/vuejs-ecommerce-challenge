export function setProducts(state, products) {
  state.products = products;
}

export function productsError(state, errorMessage) {
  state.error = true;
  state.errorMessage = errorMessage;
  state.products = [];
}
