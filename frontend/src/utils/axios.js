import axios from "axios";

const api =
axios.create({

 baseURL:
 // Empty in production: requests go to /api on the same site and the host
 // forwards them to the gateway. Local dev reads .env.development.
 import.meta.env.VITE_SERVER_URL ?? "",

 withCredentials:true

});

// If /api is not forwarded to the gateway, a static host answers with
// index.html and status 200. Treat that as an error, not as data.
api.interceptors.response.use((response) => {
  const type = String(response.headers["content-type"] || "");
  if (type.includes("text/html")) {
    return Promise.reject(new Error("The API returned a web page. Check the /api rewrite."));
  }
  return response;
});

export default api;