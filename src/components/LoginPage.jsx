
const LoginPage = () => {
  return (
    <div className="flex min-h-screen bg-gray-50 items-center justify-center px-6">
      <div className="grid md:grid-cols-2 grid-cols-1 bg-white rounded-2xl shadow-xl overflow-hidden max-w-4xl w-full">
        {/* Left Side - Login Form */}
        <div className="flex flex-col justify-center p-8">
          <h2 className="text-2xl font-semibold text-gray-800">Welcome Back</h2>
          <p className="text-gray-500 mb-6">Login to your account</p>

          <form className="space-y-4">
            <input
              type="text"
              placeholder="Login with email or phone"
              className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400"
            />
            <input
              type="password"
              placeholder="Password"
              className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400"
            />

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center space-x-2">
                <input type="checkbox" className="rounded" />
                <span>Remember me</span>
              </label>
              <a href="#" className="text-pink-500 hover:underline">
                Forgot password?
              </a>
            </div>

            <button
              type="submit"
              className="w-full bg-[#06a055] text-white py-3 rounded-lg hover:bg-[#2c9e67] transition"
            >
              Login
            </button>
          </form>
        </div>

        {/* Right Side - Illustration */}
        <div className="hidden md:flex items-center justify-center bg-gray-100 p-8">
          <div className="relative">
            {/* Room Illustration */}
            <div className="flex items-center space-x-8">
              <div className="flex flex-col items-center">
                <div className="w-20 h-32 bg-gray-200 rounded-lg flex items-center justify-center">
                  <span className="text-gray-400">👩</span>
                </div>
              </div>

              <div className="flex flex-col items-center">
                <div className="w-20 h-32 bg-gray-200 rounded-lg flex items-center justify-center">
                  <span className="text-gray-400">👨</span>
                </div>
              </div>
            </div>

            <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-24 h-6 bg-gray-300 rounded"></div>
            <div className="absolute -right-10 top-8 w-10 h-10 bg-gray-300 rounded-full"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;