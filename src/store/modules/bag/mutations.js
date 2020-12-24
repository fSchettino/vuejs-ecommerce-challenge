export function addProductToBag(state, product) {
  const productInBag = state.bag.find(item => item.uuid == product.uuid);

  if (!productInBag) {
    const newProduct = Object.assign({}, product);
    newProduct.quantity = 1;
    state.bag.push(newProduct);
  } else {
    productInBag.quantity++;
  }
}

export function removeProductFromBag(state, product) {
  state.bag = state.bag.filter(item => item.uuid !== product.uuid);
}
