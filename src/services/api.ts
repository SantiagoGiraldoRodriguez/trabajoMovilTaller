import axios from "axios";

const api = axios.create({
    baseURL: 'https://b9bd2681-9f28-4675-919d-8951d9df2091-00-1cxmm8yi4hvb9.spock.replit.dev/api',
    headers: {"Content-Type": "application/json"},
    timeout: 15000,
})

export default api