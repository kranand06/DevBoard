import { createContext, useContext, useEffect, useState } from "react"
import toast from "react-hot-toast";
import axios from "axios";
import { UserContext } from "./UserContext";

export const DevContext = createContext({});

export default function DevProvider({ children }) {

    const API_URL = import.meta.env.VITE_BACKEND_URL;

    const { user} = useContext(UserContext);


    const [githubdata, setGithubData] = useState(null);
    const [leetcodedata, setLeetcodeData] = useState(null);
    const [codechefdata, setCodechefData] = useState(null);
    const [codeforcesdata, setCodeforcesData] = useState(null);
    const [handle, setHandle] = useState(null);
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(Boolean(localStorage.getItem("token")));

    const applyPlatformData = (platform) => {
        if (!platform) return;
        setData(platform);
        setGithubData(platform.githubData ?? null);
        setLeetcodeData(platform.leetcodeData ?? null);
        setCodechefData(platform.codechefData ?? null);
        setCodeforcesData(platform.codeforcesData ?? null);
        setHandle(platform.handle ?? null);
    };

    const clearPlatformData = () => {
        setData(null);
        setGithubData(null);
        setLeetcodeData(null);
        setCodechefData(null);
        setCodeforcesData(null);
        setHandle(null);
    };

    const fetchData = async () => {
        const token = localStorage.getItem("token");
        if (!token || !user) {
            clearPlatformData();
            setLoading(false);
            return;
        }
        setLoading(true);
        try {
            const res = await axios.get(`${API_URL}/api/dev/stats`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
            const data = res.data;
            if (res.status === 200) {
                applyPlatformData(data);
            } else {
                console.error("Error fetching data:", data?.message);
            }
        } catch (error) {
            console.error("Error fetching data:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, [user]);


    const refreshData = async () => {
        const token = localStorage.getItem("token");
        if (!token) {
            console.error("No token found in localStorage.");
            return;
        }
        try {
            const res = await axios.get(`${API_URL}/api/dev/refresh`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
            const data = res?.data?.platform;
            if (res.status === 200 && data) {
                applyPlatformData(data);
                toast.success("Stats refreshed Successfully")
            } else {
                toast.error("Error fetching data");
                console.error("Error fetching data:", res?.data?.message);
            }
        } catch (error) {
            toast.error("Error fetching data");
            console.log("Error updating platform", error)
        }
    }





    const updatePlatform = async (form) => {
        const token = localStorage.getItem("token")

        if (!token) {
            console.log("No token provided")
            return false;
        }
        try {
            const res = await axios.put(
                `${API_URL}/api/dev/platform`,
                form,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                },
            );
            const data = res?.data?.platform;
            if (res.status === 200 && data) {
                applyPlatformData(data);
                toast.success("Platform Updated Successfully")
                return true;
            } else {
                toast.error("Error fetching data");
                console.error("Error fetching data:", res?.data?.message);
                return false;
            }
        } catch (error) {
            toast.error("Error fetching data");
            console.log("Error updating platform", error)
            return false;
        }
    }


    return (
        <DevContext.Provider value={{ githubdata, leetcodedata, codechefdata, codeforcesdata, data, handle, loading, updatePlatform, refreshData }}>
            {children}
        </DevContext.Provider>
    );
}

// const login = async (username, password) => {
//     const res = await loginUser(username, password);

//     if (res.success) {
//         const { token, user } = res.data;

//         localStorage.setItem("token", token);

//         setUser(user);
//         setToken(token);
//         return res;
//     }
//     else {
//         setUser(null);
//         setToken(null);
//         return res;
//     }
// };

// const signup = async (name, username, email, password) => {
//     const res = await signupUser(name, username, email, password);

//     if (res.success) {
//         const { token, user } = res.data;
//         localStorage.setItem("token", token);
//         setUser(user);
//         setToken(token);
//         return res;
//     }
//     else {
//         setUser(null);
//         setToken(null);
//         return res;
//     }
// };

// const logout = async () => {
//     localStorage.removeItem("token");
//     setUser(null);
//     setToken(null);
//     setCart({});
//     toast.success("Logged out successfully!");
// }
