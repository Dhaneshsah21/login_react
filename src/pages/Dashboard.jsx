import { Link } from "react-router-dom";

function Dashboard() {
  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-900 p-4">
      <div className="backdrop-blur-xl bg-white/10 border border-white/20 w-full max-w-xl p-10 rounded-2xl shadow-2xl text-center">

        <h1 className="text-4xl font-extrabold text-white drop-shadow mb-4">
          Premium Dashboard
        </h1>

        <p className="text-white/80 text-lg mb-6">
          Welcome! 🎉  
          You are successfully logged in to your premium account.
        </p>

        <div className="grid grid-cols-1 gap-4 text-white/90">

          <div className="p-5 bg-white/10 border border-white/20 rounded-xl hover:bg-white/20 transition-all shadow-md">
            <h2 className="text-xl font-semibold">⚡ Account Status</h2>
            <p className="text-sm mt-2">Your account is active and secure.</p>
          </div>

          <div className="p-5 bg-white/10 border border-white/20 rounded-xl hover:bg-white/20 transition-all shadow-md">
            <h2 className="text-xl font-semibold">📊 User Activity</h2>
            <p className="text-sm mt-2">No recent activity. Explore the dashboard!</p>
          </div>

          <div className="p-5 bg-white/10 border border-white/20 rounded-xl hover:bg-white/20 transition-all shadow-md">
            <h2 className="text-xl font-semibold">🎁 Premium Benefits</h2>
            <p className="text-sm mt-2">Get a clean UI, smooth navigation and more.</p>
          </div>

        </div>

        <Link
          to="/Login"
          className="bg-white text-blue-700 font-semibold px-6 py-3 rounded-lg mt-6 inline-block hover:bg-blue-200 transition"
        >
          Logout
        </Link>

      </div>
    </div>
  );
}

export default Dashboard;
