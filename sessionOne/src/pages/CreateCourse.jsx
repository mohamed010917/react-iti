import { useState } from "react";
import { useForm } from "react-hook-form";   
import axios from "axios";

export default function CreateCourse() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const [preview, setPreview] = useState("");
  const [notification, setNotification] = useState({
    message: "",
    type: "",
    show: false,
  });

  const handleImagePreview = (e) => {
    const file = e.target.files[0];

    if (file) {
      setPreview(URL.createObjectURL(file));
    }
  };

  const onSubmit = async (data) => {
    try {
      const formData = new FormData();

      formData.append("title", data.title);
      formData.append("description", data.description);
      formData.append("instructor", data.instructor);
      formData.append("duration", data.duration);

      if (data.image && data.image[0]) {
        formData.append("image", data.image[0]);
      }

      await axios.post("http://localhost:5000/courses", formData);

      setNotification({
        message: "Course created successfully",
        type: "success",
        show: true,
      });

      reset();
      setPreview("");

      setTimeout(() => {
        setNotification({
          message: "",
          type: "",
          show: false,
        });
      }, 3000);
    } catch (err) {
      console.log(err);

      setNotification({
        message: "Failed to create course",
        type: "error",
        show: true,
      });

      setTimeout(() => {
        setNotification({
          message: "",
          type: "",
          show: false,
        });
      }, 3000);
    }
  };

  return (
    <div className="min-h-screen rounded-2xl m-auto bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 flex items-center justify-center p-6">
      {notification.show && (
        <div
          className={`fixed top-5 left-1/2 -translate-x-1/2 px-6 py-3 rounded-lg text-white shadow-lg ${
            notification.type === "success"
              ? "bg-green-500"
              : "bg-red-500"
          }`}
        >
          {notification.message}
        </div>
      )}

      <div className="w-full max-w-4xl bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 shadow-2xl overflow-hidden">
        <div className="bg-gradient-to-r from-indigo-600 to-cyan-500 p-8">
          <h1 className="text-4xl font-bold text-white">
            Create New Course
          </h1>

          <p className="text-indigo-100 mt-2">
            Fill all required information then publish your course.
          </p>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="grid md:grid-cols-2 gap-8 p-8"
        >
          <div className="space-y-5">
            <div>
              <label className="text-gray-200 block mb-2">
                Course Title
              </label>

              <input
                type="text"
                placeholder="React Masterclass"
                className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder-gray-400 outline-none focus:ring-2 focus:ring-cyan-400"
                {...register("title", {
                  required: "Title is required",
                })}
              />

              {errors.title && (
                <p className="text-red-400 text-sm mt-1">
                  {errors.title.message}
                </p>
              )}
            </div>

            <div>
              <label className="text-gray-200 block mb-2">
                Instructor
              </label>

              <input
                type="text"
                placeholder="John Doe"
                className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder-gray-400 outline-none focus:ring-2 focus:ring-cyan-400"
                {...register("instructor", {
                  required: "Instructor is required",
                })}
              />

              {errors.instructor && (
                <p className="text-red-400 text-sm mt-1">
                  {errors.instructor.message}
                </p>
              )}
            </div>

            <div>
              <label className="text-gray-200 block mb-2">
                Duration (Hours)
              </label>

              <input
                type="number"
                min={1}
                placeholder="20"
                className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder-gray-400 outline-none focus:ring-2 focus:ring-cyan-400"
                {...register("duration", {
                  required: "Duration is required",
                  min: {
                    value: 1,
                    message: "Minimum duration is 1 hour",
                  },
                })}
              />

              {errors.duration && (
                <p className="text-red-400 text-sm mt-1">
                  {errors.duration.message}
                </p>
              )}
            </div>

            <div>
              <label className="text-gray-200 block mb-2">
                Course Image
              </label>

              <input
                type="file"
                accept="image/*"
                className="w-full text-white file:bg-cyan-500 file:text-white file:border-0 file:px-4 file:py-2 file:rounded-lg file:cursor-pointer cursor-pointer"
                {...register("image")}
                onChange={(e) => {
                  handleImagePreview(e);
                }}
              />
            </div>
          </div>

          <div className="space-y-5">
            <div>
              <label className="text-gray-200 block mb-2">
                Description
              </label>

              <textarea
                rows={7}
                placeholder="Write course description..."
                className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder-gray-400 resize-none outline-none focus:ring-2 focus:ring-cyan-400"
                {...register("description", {
                  required: "Description is required",
                })}
              />

              {errors.description && (
                <p className="text-red-400 text-sm mt-1">
                  {errors.description.message}
                </p>
              )}
            </div>

            <div className="h-56 rounded-2xl border border-white/20 overflow-hidden bg-slate-800 flex items-center justify-center">
              {preview ? (
                <img
                  src={preview}
                  alt="Preview"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="text-center text-gray-400">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-14 h-14 mx-auto mb-3"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 16l5-5 4 4 6-7 3 4"
                    />
                  </svg>

                  <p>Image Preview</p>
                </div>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 text-white font-semibold text-lg hover:scale-[1.02] transition duration-300 shadow-lg"
            >
              🚀 Publish Course
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}