import axios from "axios";

const show = async () => axios.get("products/infinix-inbook-2");

const productsApi = { show };

export default productsApi;
