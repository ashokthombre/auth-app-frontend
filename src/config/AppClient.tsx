
import useAuth from "@/auth/store";
import { refreshToken } from "@/services/AuthService";
import axios from "axios"

const apiClient=axios.create({
   // baseURL: import.meta.env.ViTE_API_URL || "http://localhost:8081/api/v1",
 // baseURL: import.meta.env.ViTE_API_URL || "https://auth-app-backend-qivb.onrender.com/api/v1",
  baseURL: import.meta.env.ViTE_API_URL || "https://auth-app-backend-production-b6e5.up.railway.app/api/v1",
    headers:{
        "Content-Type": "application/json"
    },
    withCredentials: true,
    timeout: 10000

});

 apiClient.interceptors.request.use((config) => {
       const token=useAuth.getState().accessToken;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  });


  //refresh token

  let isRefreshing=false;
  let pending:any[]=[];

  function queueRequest(cb:any){
    pending.push(cb);
  }

  function resolveQueue(newToken:string){
   pending.forEach(cb=>cb(newToken));
    pending=[];
  }

  apiClient.interceptors.response.use(
    (response) => response,

   async (error) => {
         console.log(error);
        const is401=error.response?.status===401;
        const originalRequest=error.config;
      //  console.log(originalRequest);
      //  console.log(".retry",originalRequest._retry);
        if(!is401 || originalRequest._retry){
            return Promise.reject(error);
        }
     originalRequest._retry=true;
        if(isRefreshing){
            return new Promise((resolve,reject)=>{
                queueRequest((newToken:string)=>{
                    if(!newToken){
                      return reject(error);
                    }
                     originalRequest.headers.Authorization=`Bearer ${newToken}`;
                    resolve(apiClient(originalRequest));
                });
            });
        }
        isRefreshing=true;
        try {
          const loginResponse= await refreshToken();
          const newToken=loginResponse.accessToken;
          if(!newToken) throw new Error("Token not found");
           useAuth
           .getState()
           .changeLocalLoginData(
            loginResponse.accessToken,
            loginResponse.user,
            true
           );

           resolveQueue(newToken);
           originalRequest.headers.Authorization=`Bearer ${newToken}`;
           return apiClient(originalRequest);

        } catch (error) {
          
            resolveQueue('null');
            useAuth.getState().logout();
             return Promise.reject(error);
        }
        finally{
            isRefreshing=false;
        }


    
    }
  );


export default apiClient;