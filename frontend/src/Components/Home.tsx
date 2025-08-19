import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import api from "../api";
import * as jwt_decode from "jwt-decode"; // ✅ Correct pour TypeScript ESM

interface IUserModel {
  _id: string;
  name: string;
  email: string;
}

interface MyJwtPayload {
  sub: string;
  email: string;
  iat: number;
  exp: number;
}

const Home = () => {
  const [activeUser, setActiveUser] = useState<IUserModel | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }

    // Décoder le token
    const decodeJwt = jwt_decode as unknown as <T>(token: string) => T;
    const decoded = decodeJwt<MyJwtPayload>(token);
    const userId = decoded.sub;

    api.get(`/users/${userId}`)
      .then((res) => setActiveUser(res.data))
      .catch((err) => {
        console.error("Error fetching user:", err);
        navigate("/login");
      });
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div style={{
      color: "white",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      minHeight: "100vh",
      flexDirection: "column",
      background: "#e6f2ecff",
    }}>
      <div>Welcome {activeUser?.name || "Loading..."}</div>
      <div>
        <button onClick={handleLogout} style={{ width: 200, marginTop: 20 }}>
          Log Out
        </button>
      </div>
    </div>
  );
};

export default Home;





