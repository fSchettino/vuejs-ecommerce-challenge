export function addProductToWishList(state, product) {
  const productInWishList = state.wishList.find(
    item => item.uuid == product.uuid
  );

  if (!productInWishList) {
    const newProduct = Object.assign({}, product);
    state.wishList.push(newProduct);
  } else {
    return false;
  }
}

export function removeProductFromWishList(state, product) {
  state.wishList = state.wishList.filter(item => item.uuid !== product.uuid);
}
