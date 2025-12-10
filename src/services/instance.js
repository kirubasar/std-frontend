import axios from "axios";

const baseURL = "http://localhost:3005/api/v3";

const instance = axios.create({
    baseURL,
    timeout: 5000,
});

const protectedInstance = axios.create({
    baseURL,
    timeout: 5000,
});

// 🔥 DO NOT SET CONTENT-TYPE MANUALLY
function setAuthToken(token) {
    if (token) {
        protectedInstance.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    } else {
        delete protectedInstance.defaults.headers.common["Authorization"];
    }
}

export { instance, protectedInstance, setAuthToken };
