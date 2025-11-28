import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/Login");
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-900 p-4">
      <div className="backdrop-blur-xl bg-white/10 border border-white/20 w-full max-w-md p-8 rounded-2xl shadow-2xl">

        <h1 className="text-3xl font-extrabold text-center text-white mb-6">
          Create Account
        </h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            className="p-3 rounded-lg bg-white/20 text-white border border-white/30 placeholder-white/70 
                       focus:bg-white/30 outline-none"
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            className="p-3 rounded-lg bg-white/20 text-white border border-white/30 placeholder-white/70 
                       focus:bg-white/30 outline-none"
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Create Password"
            value={formData.password}
            onChange={handleChange}
            className="p-3 rounded-lg bg-white/20 text-white border border-white/30 placeholder-white/70 
                       focus:bg-white/30 outline-none"
            required
          />

          <button className="bg-white text-blue-700 font-semibold p-3 rounded-lg hover:bg-blue-200 transition">
            Register
          </button>

          <p className="text-center text-white/80 text-sm mt-2">
            Already have an account?
            <Link to="/Login" className="text-yellow-300 ml-1 font-semibold hover:underline">
              Login
            </Link>
          </p>

        </form>
      </div>
    </div>
  );
}

export default Register;
