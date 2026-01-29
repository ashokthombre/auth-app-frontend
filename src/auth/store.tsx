
import type { LoginData } from "@/models/LoginData";
import type LoginResponseData from "@/models/LoginResponseData";
import type User from "@/models/User";
import { loginUser, logoutUser } from "@/services/AuthService";
import { create } from "zustand";
import { persist } from "zustand/middleware";

const LOCAL_KEY = "app_state";
type AuthState = {
  accessToken: string | null;
  user: User | null;
  authStatus: boolean;
  authLoading: boolean;

  login: (loginData: LoginData) => Promise<LoginResponseData>;
  logout: (silent?: boolean) =>void;
  checkLogin: () => boolean | undefined;

  changeLocalLoginData: (
    accessToken: string,
    user: User,
    authStatus: boolean
  ) => void;
};

//main logic for global state
const useAuth = create<AuthState>()(
  persist(
    (set, get) => ({
      accessToken: null,
      user: null,
      authStatus: false,
      authLoading: false,

      changeLocalLoginData: (accessToken, user, authStatus) => {
        set({
          accessToken,
          user,
          authStatus,
        });
      },
      login: async (loginData) => {
        // console.log("started login...");
        set({ authLoading: true });
        try {
          const loginResponseData = await loginUser(loginData);
          //console.log(loginResponseData);
          set({
            accessToken: loginResponseData.accessToken,
            user: loginResponseData.user,
            authStatus: true,
          });
          return loginResponseData;
        } catch (error) {
          console.log(error);
          throw error;
        } finally {
          set({
            authLoading: false,
          });
        }
      },
      logout: async () => {
        try {
          //   if (!silent) {
          //     await logoutUser();
          //   }
          set({
            authLoading: true,
          });
             await logoutUser();
        
        } catch (error) {
        
        } finally {
          set({
            authLoading: false,
          });
        }
        // await logoutUser();
        set({
          accessToken: null,
          user: null,
          authLoading: false,
          authStatus: false,
        });
      },
      checkLogin: () => {
        if (get().accessToken && get().authStatus) return true;
        else false;
      },
    }),

    { name: LOCAL_KEY }
  )
);

export default useAuth;


// import type { LoginData } from "@/models/LoginData";
// import type LoginResponseData from "@/models/LoginResponseData";
// import type User from "@/models/User";

// import { loginUser, logoutUser } from "@/services/AuthService";
// import { refreshToken } from "@/services/AuthService";

// import { create } from "zustand";
// import { persist } from "zustand/middleware";
// import { jwtDecode} from "jwt-decode";

// const LOCAL_KEY = "app_state";

// type JwtPayload = {
//   exp: number;
// };

// type AuthState = {
//   accessToken: string | null;
//   user: User | null;
//   authStatus: boolean;
//   authLoading: boolean;
//   refreshTimer: number | null;

//   login: (loginData: LoginData) => Promise<LoginResponseData>;
//   logout: (silent?: boolean) => void;

//   startTokenTimer: (token: string) => void;
//   renewAccessToken: () => Promise<void>;
// };

// const useAuth = create<AuthState>()(
//   persist(
//     (set, get) => ({
//       accessToken: null,
//       user: null,
//       authStatus: false,
//       authLoading: false,
//       refreshTimer: null,

//       /*  START ACCESS TOKEN TIMER */
//       startTokenTimer: (token: string) => {
//         try {
//           const decoded = jwtDecode<JwtPayload>(token);
//           const expiresIn = decoded.exp * 1000 - Date.now();

//           // token already expired → refresh immediately
//           if (expiresIn <= 0) {
//             console.log("Token renewed");
//             get().renewAccessToken();
//             return;
//           }

//           // clear existing timer
//           if (get().refreshTimer) {
//             clearTimeout(get().refreshTimer!);
//           }

//           // refresh 5 seconds before expiry
//           const timer = window.setTimeout(() => {
//             get().renewAccessToken();
//           }, expiresIn - 5000);

//           set({ refreshTimer: timer });
//         } catch (error) {
//           get().logout(true);
//         }
//       },

//       /*  RENEW ACCESS TOKEN USING COOKIE */
//       renewAccessToken: async () => {
//         try {
//             console.log("Renew access token");
//           const response = await refreshToken();

//           set({
//             accessToken: response.accessToken,
//             user: response.user, // optional if backend sends it
//             authStatus: true,
//           });

//           get().startTokenTimer(response.accessToken);
//         } catch (error) {
//           console.log("Refresh token expired or invalid");
//           get().logout(true);
//         }
//       },

//       /*  LOGIN */
//       login: async (loginData) => {
//         set({ authLoading: true });
//         try {
//           const response = await loginUser(loginData);

//           set({
//             accessToken: response.accessToken,
//             user: response.user,
//             authStatus: true,
//           });

//           get().startTokenTimer(response.accessToken);

//           return response;
//         } finally {
//           set({ authLoading: false });
//         }
//       },

//       /* LOGOUT */
//       logout: async (silent = false) => {
//         try {
//           if (!silent) {
//             await logoutUser();
//           }
//         } catch {}

//         if (get().refreshTimer) {
//           clearTimeout(get().refreshTimer!);
//         }

//         set({
//           accessToken: null,
//           user: null,
//           authStatus: false,
//           authLoading: false,
//           refreshTimer: null,
//         });
//       },
//     }),
//     {
//       name: LOCAL_KEY,

//       /*RESTORE SESSION AFTER PAGE REFRESH */
//       onRehydrateStorage: () => (state) => {
//         if (state?.accessToken) {
//           state.startTokenTimer(state.accessToken);
//         }
//       },
//     }
//   )
// );

// export default useAuth;
