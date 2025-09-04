import axios from "axios";

const API = axios.create({
    baseURL:'http://localhost:4000'
})
// Attach JWT Token
API.interceptors.request.use((config)=>{
    const token = localStorage.getItem('token');
    if(token) configure.header.Authorization = `Bear ${token}`
    return config;

})
export default API;

    