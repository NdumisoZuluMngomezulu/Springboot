import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    headers: {
        "Content-Type": "application/json"
    },
    //Send the session cookie on cross-origin calls to the API
    withCredentials: true,
    // Spring Security hands out the CSRF token in the XSRF-TOKEN
    //expects it back in the X-XSRF-TOKEN header. The api runs on another
    //origin(different port in dev), so axios must be told explicitly to 
    //attach the header otherwise every post/patch would get 403
    withXSRFToken: true,
    xsrfCookieName: "XSRF-TOKEN",
    xsrfHeaderName: "X-XSRF-TOKEN"
});

const SAFE_METHODS = ["get","head","options"];

function hasCsrfCookie() {
    return document.cookie
        .split("; ")
        .some((cookie) => cookie.startsWith("XSRF-TOKEN="));
}

//Before any state-change request, make sure a CSRF token exists
// Axios response interceptor that watches for 401 Unauthorized errors 
// across your API calls and broadcasts a global "auth:unauthorized" browser event so your app can react 
// (usually by logging the user out or redirecting to a login page)
api.interceptors.response.use(
    (response) => response,
    (error) => {
        const url = error.config?.url ?? "";

        if (error.response?.status === 401 && !url.startsWith("/auth")) {
            window.dispatchEvent(new Event("auth:unauthorized"));
        }

        return Promise.reject(error);
    }
);

export default api;