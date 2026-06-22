import { useEffect } from "react";
import { Link } from "react-router-dom";

export default function Home() {
    useEffect(() => {
        document.title = "Home Page";
        console.log("Home Component Mounted");
        return () => {
            console.log("Home Component Unmounted");
        };
    }, []) ;
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-100">
      <h1 className="mb-4 text-4xl font-bold text-gray-800">
        Welcome to Our Learning Platform
      </h1>

      <p className="mb-8 text-lg text-gray-600">
        Start your learning journey by exploring our courses.
      </p>

      <Link
        to="/courses"
        className="rounded-lg bg-blue-600 px-6 py-3 text-white font-semibold transition hover:bg-blue-700"
      >
        View Courses
      </Link>
    </div>
  );
}