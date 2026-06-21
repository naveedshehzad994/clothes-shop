import req from "./fetchWrapper.js";

export const signup = (data) => {
  return req("/register", "POST", data);
};

// Call to admin get request
export const protectRoute = () => {
  return req("/Admin");
};

// Call to login get request
export const login_get = () => {
  return req("/login_get");
};

// call to login Post
export const login_post = (data) => {
  return req("/login_post", "POST", data);
};
export const add_product = (data) => {
  return req('add_product', "POST", data)
}
export const productList = () => {
  return req('productList')
}
export const singleProduct = (id) => {
  return req(`singleproduct/${id}`)
}