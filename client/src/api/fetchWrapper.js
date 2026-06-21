import axios from "axios";
const api = axios.create({
  baseURL: "http://localhost:3001/api",
  withCredentials: true,
});

const req = (endpoint, method = "GET", data = null) => {
  return api({
    url: endpoint,
    method,
    data,
  });
};

export default req;
