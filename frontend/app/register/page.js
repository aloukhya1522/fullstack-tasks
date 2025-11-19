import { UserCircleIcon, EnvelopeIcon, LockClosedIcon } from '@heroicons/react/24/solid';
import Link from 'next/link';

export default function RegisterPage() {
  return (
    <div className="min-h-screen bg-pink-100 flex flex-col justify-center items-center font-sans">
      <div className="bg-white p-10 rounded-3xl shadow-lg w-96">
        <h2 className="text-3xl font-bold text-purple-800 text-center mb-6">Register</h2>
        <form className="flex flex-col space-y-4">
          <div className="relative">
            <UserCircleIcon className="w-5 h-5 absolute top-3 left-3 text-purple-400" />
            <input type="text" placeholder="Name" className="w-full p-3 pl-10 border rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400"/>
          </div>
          <div className="relative">
            <EnvelopeIcon className="w-5 h-5 absolute top-3 left-3 text-purple-400" />
            <input type="email" placeholder="Email" className="w-full p-3 pl-10 border rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400"/>
          </div>
          <div className="relative">
            <LockClosedIcon className="w-5 h-5 absolute top-3 left-3 text-purple-400" />
            <input type="password" placeholder="Password" className="w-full p-3 pl-10 border rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400"/>
          </div>
          <button className="bg-purple-700 hover:bg-purple-800 text-white font-semibold py-3 rounded-xl shadow-md transition-colors">
            Register
          </button>
        </form>
        <p className="mt-4 text-center text-purple-700">
          Already have an account?{' '}
          <Link href="/login" className="text-purple-900 font-semibold hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
