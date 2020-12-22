import Vue from "vue";
import axios from "axios";
import VueAxios from "vue-axios";

const baseURL = "https://api.musement.com/api/v3/venues/164";

axios.defaults.baseURL = baseURL;
axios.defaults.headers.common["Accept-Language"] = "it";
axios.defaults.headers.common["Content-Type"] = "application/json";
axios.defaults.headers.common["x-musement-currency"] = "EUR";
axios.defaults.headers.common["x-musement-version"] = "3.4.0";

Vue.use(VueAxios, axios);
