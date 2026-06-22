import { useEffect } from "react";
import Course from "./Course";
import { useState } from "react";
import axios from "axios";


export default function Courses() {
    const [courses, setCourses] = useState([]);
    //mounted page
    useEffect(() => {
        document.title = "Courses Page";
        axios.get("http://localhost:5000/")
            .then(res => setCourses(res.data))
            .catch(err => console.error("Failed to fetch courses", err));

        return () => {
            console.log("Courses Component Unmounted");
        };
    }, []) ;


    return (
        <div className="container mx-auto px-4 py-8">
            <h2 className="text-3xl font-bold mb-6">Our Courses</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {
                 courses.length > 0 ? courses.map((course , index) => (
                        <Course course={course} key={index}/> 
                    )) : <p className="text-gray-500">No courses available at the moment.</p>
                }
            </div>
       </div>
    )
}