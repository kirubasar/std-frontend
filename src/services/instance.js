import axios from "axios";

const baseURL = "https://std-backend-y7xv.onrender.com/api/v3";

const instance = axios.create({
    baseURL,
    timeout: 5000,
});

const protectedInstance = axios.create({
    baseURL,
    timeout: 5000,
});


function setAuthToken(token) {
    if (token) {
        protectedInstance.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    } else {
        delete protectedInstance.defaults.headers.common["Authorization"];
    }
}

export { instance, protectedInstance, setAuthToken };
