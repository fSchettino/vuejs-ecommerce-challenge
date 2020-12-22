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
  key: "js-challenge-storage",
  asyncStorage: true,
  storage: localForage,
  modules: ["products", "bag"]
});

export default new Vuex.Store({
  modules: {
    products,
    bag
  },
  plugins: [vuexLocal.plugin]
});
