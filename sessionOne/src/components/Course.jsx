import { Link } from "react-router-dom";

export default function Course({ course }) {
  return (
    <div className="group relative overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900 shadow-lg transition-all duration-500 hover:-translate-y-3 hover:border-cyan-500/40 hover:shadow-2xl">

      <div className="relative h-56 overflow-hidden">
        <img
          src={course.image}
          alt={course.title}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

        <span
          className={`absolute right-4 top-4 rounded-full border px-4 py-1 text-xs font-semibold backdrop-blur-md ${
            course.status === "Available"
              ? "border-green-500/30 bg-green-500/20 text-green-300"
              : "border-orange-500/30 bg-orange-500/20 text-orange-300"
          }`}
        >
          {course.status}
        </span>
      </div>

      <div className="space-y-5 p-6">
        <h3 className="text-2xl font-bold text-white transition-colors duration-300 group-hover:text-cyan-400">
          {course.title}
        </h3>

        <p className="text-sm leading-7 text-zinc-400">
          {course.description}
        </p>

        <div className="flex items-center justify-between border-t border-zinc-800 pt-4">
          <span className="rounded-lg bg-zinc-800 px-3 py-1 text-sm text-zinc-300">
            {course.duration}
          </span>

          <Link to={"/courses/" + course._id}  className="rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-5 py-2 text-sm font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/40">
          
               "Start Course"
            
          </Link>
        </div>
      </div>

      {/* Glow Effect */}
      <div className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100">
        <div className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-cyan-500/20 blur-3xl"></div>
        <div className="absolute -bottom-10 -right-10 h-40 w-40 rounded-full bg-blue-500/20 blur-3xl"></div>
      </div>
    </div>
  );
}