export function setProducts(state, data) {
  state.products = data;
  state.error = false;
  state.errorMessage = "";
}

export function productsError(state, errorMessage) {
  state.error = true;
  state.errorMessage = errorMessage;
  state.products = [];
  state.limit = 6;
  state.offset = 0;
}

export function updateOffset(state, offset) {
  state.offset = offset;
}
