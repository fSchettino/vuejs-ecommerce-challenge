import Vue from "vue";
import Vuex from "vuex";

// Importing persistence modules
import localForage from "localforage";
import VuexPersistence from "vuex-persist";

// Importing store modules
import venue from "./modules/venue";
import products from "./modules/products";
import wishList from "./modules/wishList";
import bag from "./modules/bag";

Vue.use(Vuex);

const vuexLocal = new VuexPersistence({
  key: "js-challenge-storage",
  asyncStorage: true,
  storage: localForage,
  modules: ["venue", "products", "wishList", "bag"]
});

export default new Vuex.Store({
  state: {
    loading: false
  },

  mutations: {
    setLoading: (state, bool) => {
      state.loading = bool;
    }
  },

  modules: {
    venue,
    products,
    wishList,
    bag
  },

  plugins: [vuexLocal.plugin]
});
