import { useContext, useState, useEffect } from "react";
import { AppContext } from "../context/AppContext";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const { backendUrl, login, token } = useContext(AppContext);
  const navigate = useNavigate();

  const [state, setState] = useState("Login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    try {
      const formData = new URLSearchParams();
      let url = "";

      if (state === "Login") {
        url = `${backendUrl}/api/auth/login`;
        formData.append("email", email);
        formData.append("password", password);

        const { data } = await axios.post(url, formData, {
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
        });

        login(data.access_token, data.role);
        toast.success("Login successful!");
        navigate("/profile");
      } else {
        url = `${backendUrl}/api/auth/register`;
        formData.append("name", name);
        formData.append("email", email);
        formData.append("password", password);

        await axios.post(url, formData, {
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
        });

        toast.success("Account created successfully. Please login.");
        setState("Login");
        setPassword("");
      }
    } catch (error) {
      toast.error(
        error.response?.data?.detail?.[0]?.msg ||
          error.response?.data?.message ||
          "Something went wrong"
      );
    }
  };

  useEffect(() => {
    if (token) navigate("/profile");
  }, [token, navigate]);

  return (
    <div className="min-h-[80vh] flex justify-center items-center">
      <form
        onSubmit={onSubmitHandler}
        className="flex flex-col gap-4 p-8 border rounded-xl shadow-lg min-w-[340px] sm:min-w-96 bg-white"
      >
        <h2 className="text-2xl font-semibold text-center mb-4">
          {state === "Sign Up" ? "Create Account" : "Login"}
        </h2>

        {state === "Sign Up" && (
          <input
            className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            autoComplete="name"
          />
        )}

        <input
          className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          placeholder="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          autoComplete="username"
        />

        <input
          className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          autoComplete="current-password"
        />

        <button className="bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition-all">
          {state === "Sign Up" ? "Create Account" : "Login"}
        </button>

        <p className="text-center text-gray-600">
          {state === "Sign Up" ? (
            <>
              Already have an account?{" "}
              <span
                onClick={() => setState("Login")}
                className="text-blue-500 cursor-pointer"
              >
                Login
              </span>
            </>
          ) : (
            <>
              Don't have an account?{" "}
              <span
                onClick={() => setState("Sign Up")}
                className="text-blue-500 cursor-pointer"
              >
                Sign Up
              </span>
            </>
          )}
        </p>
      </form>
    </div>
  );
};

export default Login;
