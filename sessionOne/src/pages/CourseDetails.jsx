import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

export default function CourseDetails() {
    const { id } = useParams();
  const [course, setCourse] = useState(null) ;

  useEffect(() => {
    document.title = "Course Details";
    axios.get(`http://localhost:5000/courses/${id}`)
        .then(res => setCourse(res.data))
        .catch(err => console.error("Failed to fetch course details", err));
  }, [id]) ;
    const [isFavorite, setIsFavorite] = useState(false) ;
    useEffect(() => {
        document.title = course ? course.title : "Course Not Found";
    }, [course]) ;

    if (!course) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-100">
                <h2 className="text-2xl font-semibold text-gray-700">Course Not Found</h2>
            </div>
        );
    }

  return (
    <div className="min-h-screen bg-gray-100 py-10">
      <div className="mx-auto max-w-4xl overflow-hidden rounded-2xl bg-white shadow-lg">
        <img
          src={course.image}
          alt={course.title}
          className="h-80 w-full object-cover"
        />

        <div className="p-8">
          <div className="mb-4 flex items-center justify-between">
            <h1 className="text-3xl font-bold text-gray-900">
              {course.title}
            </h1>

            <span
              className={`rounded-full px-4 py-2 text-sm font-semibold ${
                course.status === "Available"
                  ? "bg-green-100 text-green-700"
                  : "bg-yellow-100 text-yellow-700"
              }`}
            >
              {course.status}
            </span>
          </div>

          <p className="mb-6 leading-7 text-gray-600">
            {course.description}
          </p>

          <div className="mb-8 flex items-center gap-6 text-gray-700">
            <div>
              <span className="font-semibold">Duration:</span>{" "}
              {course.duration}
            </div>
          </div>

          <button
            onClick={() => setIsFavorite(!isFavorite)}
            className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
            disabled={course.status !== "Available"}
          >
           {isFavorite ? "Added To Favorite" : "Add To Favorite"}
          </button>
        </div>
      </div>
    </div>
  );
}