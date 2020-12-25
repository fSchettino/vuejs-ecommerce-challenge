import Vue from "vue";

export async function fetchProducts({ commit }, { limit, offset }) {
  try {
    commit("setLoading", true, { root: true });

    const { data } = await Vue.axios({
      url: `/venues/164/activities?limit=${limit}&offset=${offset}`
    });

    commit("setProducts", data);
  } catch (error) {
    commit("productsError", error.message);
  } finally {
    commit("setLoading", false, { root: true });
  }
}
