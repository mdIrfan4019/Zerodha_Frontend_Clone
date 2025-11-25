import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCookies } from "react-cookie"; // <-- Dependency that needs to be installed
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";

const Home = () => {
  const navigate = useNavigate();
  // We use "token" here to specify which cookie to track
  const [cookies, removeCookie] = useCookies(["token"]); 
  const [username, setUsername] = useState("");
  // New state to manage loading/verification status
  const [isLoading, setIsLoading] = useState(true); 

  useEffect(() => {
    const verifyCookie = async () => {
      // 1. Check for token existence locally
      if (!cookies.token) {
        navigate("/login");
        return; 
      }
      
      try {
        // 2. Verify token with the backend (Server Port 5000)
        // Ensure your server is running on http://localhost:5000
        const { data } = await axios.post(
          "http://localhost:5000",
          {},
          { withCredentials: true }
        );
        
        const { status, user } = data;
        
        if (status) {
          setUsername(user);
          // Only show toast notification if username is new
          if (!username) {
            toast(`Welcome back, ${user}`, {
                position: "top-right",
                autoClose: 1500,
            });
          }
        } else {
          // Status is false (token invalid/expired)
          removeCookie("token");
          navigate("/login");
        }
      } catch (error) {
          // API call failed entirely (e.g., server not running, CORS)
          console.error("Verification failed (Check Server/CORS):", error);
          removeCookie("token");
          navigate("/login");
      } finally {
        // 3. Set loading to false once check is complete
        setIsLoading(false);
      }
    };
    verifyCookie();
  }, [cookies.token, navigate, removeCookie, username]); // Added username to dependencies for toast check

  const Logout = () => {
    removeCookie("token");
    navigate("/login");
  };

  // If loading, show a simple loading message
  if (isLoading) {
    return <div className="home_page" style={{ background: 'white', color: 'black' }}>
        <h4>Verifying Session...</h4>
    </div>;
  }

  // If verification failed and redirected, this code won't run.
  // If verification succeeded, the main page content renders.
  return (
    <>
      <div className="home_page">
        <h4>
          {" "}
          Welcome <span>{username}</span>
        </h4>
        <button onClick={Logout}>LOGOUT</button>
      </div>
      <ToastContainer />
    </>
  );
};
export default Home;