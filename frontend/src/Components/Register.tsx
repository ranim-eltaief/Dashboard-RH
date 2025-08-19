import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api"; 

interface IUserModel {
  fullName: string;
  email: string;
  password: string;
}

const Register = () => {
  const [data, setData] = useState<IUserModel>({
    fullName: "",
    email: "",
    password: "",
  });
  const [message, setMessage] = useState<string>("");
  const navigate = useNavigate();

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = event.target;
    setData({ ...data, [id]: value });
    setMessage("");
  };

  const resetData = () => {
    setData({ fullName: "", email: "", password: "" });
  };

  const handleFormSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!data.fullName || !data.email || !data.password) {
      setMessage("Please fill all the fields");
      return;
    }

    try {
      // Appel au backend NestJS pour créer l'utilisateur
      const response = await api.post("/auth/register", {
        fullName: data.fullName,
        email: data.email,
        password: data.password,
      });

      if (response.data) {
        resetData();
        setMessage("User registered successfully. Redirecting to Login...");
        setTimeout(() => navigate("/login"), 1500); // redirection automatique
      } else {
        setMessage("Registration failed");
      }
    } catch (error: any) {
      console.error(error);
      setMessage(error.response?.data?.message || "Server error");
    }
  };

  return (
    <>
      <div className="background">
        <div className="shape"></div>
        <div className="shape"></div>
      </div>
      <form onSubmit={handleFormSubmit}>
        <h3>Register Here</h3>

        <label>Full Name</label>
        <input
          type="text"
          placeholder="Full Name"
          id="fullName"
          value={data.fullName}
          onChange={handleInputChange}
        />

        <label>Email</label>
        <input
          type="email"
          placeholder="Email"
          id="email"
          value={data.email}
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

        <button type="submit">Register</button>

        <div className="social">
          {message && <p>{message}</p>}
          <br />
          <h4>
            <Link to="/login">Login</Link>
          </h4>
        </div>
      </form>
    </>
  );
};

export default Register;





