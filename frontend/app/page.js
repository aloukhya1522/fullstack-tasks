// frontend/app/page.js
import Link from "next/link";

export default function Dashboard() {
  return (
    <div className="flex flex-col items-center justify-center text-center space-y-6">
      <h2 className="text-4xl font-bold text-purple-800">Welcome to My Fullstack Portfolio</h2>
      <p className="text-lg max-w-xl text-gray-700">
        Hi! I am Aloukhya, a passionate fullstack developer. Explore my work, login to your account or register to get started.
      </p>

      <div className="flex space-x-6">
        <Link href="/login">
          <button className="bg-purple-700 hover:bg-purple-800 text-white px-6 py-3 rounded-xl shadow-md transition-colors">
            Login
          </button>
        </Link>
        <Link href="/register">
          <button className="bg-purple-700 hover:bg-purple-800 text-white px-6 py-3 rounded-xl shadow-md transition-colors">
            Register
          </button>
        </Link>
      </div>

      <p className="text-gray-600 mt-8 max-w-md">
        I love building fullstack applications with React, Next.js, Node.js, and MongoDB. My goal is to create beautiful and functional web applications.
      </p>
    </div>
  );
}
