import api from "../api.js"

export const login = async (token) => {
    const { data } = await api.post("/api/auth/login", { token })
    return data
}

export const logout = async () => {
    try {
        const { data } = await api.get("/api/auth/logout")
        console.log(data)
        return data

    } catch (error) {
        console.log(error)
    }
}

export const me = async () => {
    const { data } = await api.get("/api/auth/me")
    return data
}