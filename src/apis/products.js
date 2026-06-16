import axios from "axios";

const show = async slug => axios.get(`products/${slug}`);
const fetch = async () => axios.get("products");
const productsApi = { show, fetch };

export default productsApi;
