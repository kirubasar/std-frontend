import { instance, protectedInstance } from "./instance"

const authServices={
    login: async(data)=>{
        return await instance.post('/auth/login', data)
    },
    register: async(data)=>{
        return await instance.post('/auth/register', data)
    },
    logout: async()=>{
        return await protectedInstance.post('/auth/logout')
    }
}
export default authServices;