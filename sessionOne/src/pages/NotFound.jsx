import { Link } from "react-router-dom";

export default function NotFound(){
    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-gray-100">
          <h1 className="mb-4 text-4xl font-bold text-gray-800">404 - Page Not Found</h1>
          <p className="mb-8 text-lg text-gray-600">Sorry, the page you are looking for does not exist.</p>
          <Link to="/" className="rounded-lg bg-blue-600 px-6 py-3 text-white font-semibold transition hover:bg-blue-700">Go Back Home</Link>
        </div>
      );    
}