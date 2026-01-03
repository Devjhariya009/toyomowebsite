import axios from "./axiosConfig";

// Base token header generator
const getAuthHeaders = (useAuth = true) => {
  const token = localStorage.getItem("token");

  const headers = {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  };

  // Only add Authorization header if useAuth is true and token exists
  if (useAuth && token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  return { headers };
};




export function getRequest(URL, useAuth = true) {
const baseUrl = import.meta.env.VITE_REACT_APP_BACKEND_URL || "http://localhost:8000/api/v1/";
  return axios
    .get(`${baseUrl}${URL}`, getAuthHeaders(useAuth))
    .then(res => res)
    .catch(error => {
      handleError(error);
      throw error.response || error;
    });
}



// ✅ POST Request
export function postRequest(URL, payload, requiresAuth = false) {
 const baseUrl = import.meta.env.VITE_REACT_APP_BACKEND_URL || "http://localhost:8000/api/v1/"; 

  const headers = requiresAuth
    ? getAuthHeaders()
    : { headers: { "Content-Type": "application/json" } };

  return axios
    .post(`${baseUrl}${URL}`, payload, headers)
    .then((response) => response)
    .catch((error) => {
      handleError(error);
      throw error.response || error;
    });
}



// ✅ PATCH Request
export function patchRequest(URL, payload) {
const baseUrl = import.meta.env.VITE_REACT_APP_BACKEND_URL || "http://localhost:8000/api/v1/";
  return axios
    .patch(`${baseUrl}${URL}`, payload, getAuthHeaders())
    .then(response => response)
    .catch(error => {
      handleError(error);
      throw error.response || error;
    });
}


// ✅ DELETE Request
export function deleteRequest(URL) {
const baseUrl = import.meta.env.VITE_REACT_APP_BACKEND_URL || "http://localhost:8000/api/v1/";
  return axios
    .delete(`${baseUrl}${URL}`, getAuthHeaders())
    .then(response => response)
    .catch(error => {
      handleError(error);
      throw error.response || error;
    });
}


// Optional: Error handling logic
function handleError(error) {
  if (error?.response?.status === 401) {
    console.warn("Unauthorized. Logging out...");
    localStorage.removeItem("token");
    window.location.href = "/login";
  } else if (error?.response?.status === 403) {
    console.error("Forbidden access.");
  }
}
