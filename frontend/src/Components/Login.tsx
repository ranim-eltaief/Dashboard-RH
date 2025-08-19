import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api"; // axios instance pointant vers ton backend

interface ILoginModel {
  email: string;
  password: string;
}

const Login = () => {
  const [data, setData] = useState<ILoginModel>({ email: "", password: "" });
  const navigate = useNavigate();

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = event.target;
    setData({ ...data, [id]: value });
  };

  const handleFormSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!data.email || !data.password) {
      alert("Please fill all the fields");
      return;
    }

    try {
      // Appel à ton backend NestJS via axios
      const response = await api.post("/auth/login", data);

      // Backend doit renvoyer { token: "..." }
      if (!response.data.token) {
        alert("Login failed: token not received");
        return;
      }

      localStorage.setItem("token", response.data.token); // Stocke le token
      navigate("/"); // Redirige vers Home.tsx

    } catch (error: any) {
      console.error("Error during login:", error);
      alert(error.response?.data?.message || "An error occurred. Please try again later.");
    }
  };

  return (
    <>
      <div className="background">
        <div className="shape"></div>
        <div className="shape"></div>
      </div>
      <form onSubmit={handleFormSubmit}>
        <h3>Login Here</h3>

        <label>Email</label>
        <input
          type="email"
          placeholder="Email"
          value={data.email}
          id="email"
          onChange={handleInputChange}
        />

        <label>Password</label>
        <input
          type="password"
          placeholder="Password"
          id="password"
          value={data.password}
          onChange={handleInputChange}
        />

        <button type="submit">Log In</button>

        <div className="social">
          <h4>
            <Link to="/register">Register</Link>
          </h4>
        </div>
      </form>
    </>
  );
};

export default Login;



