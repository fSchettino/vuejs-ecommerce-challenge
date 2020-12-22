import Vue from "vue";
import Vuex from "vuex";

// Importing persistence modules
import localForage from "localforage";
import VuexPersistence from "vuex-persist";

// Importing store modules
import products from "./modules/products";
import bag from "./modules/bag";

Vue.use(Vuex);

const vuexLocal = new VuexPersistence({
  key: "vue-shop-with-storage-data",
  asyncStorage: true,
  storage: localForage,
  modules: ["bag"]
});

export default new Vuex.Store({
  modules: {
    products,
    bag
  },
  plugins: [vuexLocal.plugin] // Using plugin in vuex store
});
