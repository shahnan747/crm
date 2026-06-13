import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      const { data } = await axios.post(
        "http://localhost:5000/api/login",
        form
      );

      localStorage.setItem(
        "token",
        data.token
      );

      navigate("/userdata");
    } catch (error) {
      alert(
        error.response?.data?.message ||
          "Login Failed"
      );
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center">
      <form
        onSubmit={submitHandler}
        className="w-96 p-6 shadow-lg rounded"
      >
        <h1 className="text-2xl font-bold mb-4">
          Login
        </h1>

        <input
          className="border p-2 w-full mb-3"
          placeholder="Email"
          onChange={(e) =>
            setForm({
              ...form,
              email: e.target.value,
            })
          }
        />

        <input
          type="password"
          className="border p-2 w-full mb-3"
          placeholder="Password"
          onChange={(e) =>
            setForm({
              ...form,
              password: e.target.value,
            })
          }
        />

        <button className="bg-green-500 text-white p-2 w-full">
          Login
        </button>

        <p className="mt-3">
          New User?
          <Link
            to="/"
            className="text-blue-500 ml-1"
          >
            Register
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Login;