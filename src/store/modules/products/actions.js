import Vue from "vue";

export async function fetchProducts({ commit }) {
  try {
    commit("setLoading", true, { root: true });

    const { data } = await Vue.axios({
      url: "/activities?limit=6&offset=0"
    });

    commit("setProducts", data);
  } catch (error) {
    commit("productsError", error.message);
  } finally {
    commit("setLoading", false, { root: true });
  }
}
