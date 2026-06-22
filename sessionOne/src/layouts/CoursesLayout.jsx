import { NavLink, Outlet } from "react-router-dom";

export default function CoursesLayout() {
  return (
    <div className="container mx-auto p-5">
      <h1 className="text-3xl font-bold mb-5">Courses</h1>

      <nav className="flex gap-4 mb-6">
        <NavLink
          to=""
          end
          className={({ isActive }) =>
            isActive ? "text-blue-600 font-bold" : "text-gray-600"
          }
        >
          Courses List
        </NavLink>

        <NavLink
          to="add"
          className={({ isActive }) =>
            isActive ? "text-blue-600 font-bold" : "text-gray-600"
          }
        >
          Add Course
        </NavLink>
      </nav>

      <Outlet />
    </div>
  );
}