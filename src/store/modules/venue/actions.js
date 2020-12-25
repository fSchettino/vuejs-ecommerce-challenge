import Vue from "vue";

export async function getVenueInformation({ commit }) {
  try {
    commit("setLoading", true, { root: true });

    const { data } = await Vue.axios({
      url: "/venues/164"
    });

    commit("setVenueInformation", data);
    commit("setVenueEventsCount", data.events_count);
  } catch (error) {
    commit("venueError", error.message);
  } finally {
    commit("setLoading", false, { root: true });
  }
}
