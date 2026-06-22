import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import Course from "./models/course.js";
import upload from "./middleware/upload.js";


const app = express();
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

const PORT =  5000;


// Connect to MongoDB localhost
mongoose.connect("mongodb://localhost:27017/course")
    .then(() => console.log("Connected to MongoDB"))
    .catch((err) => console.error("Failed to connect to MongoDB", err));

app.get("/", (req, res) => {
    const courses = Course.find()
        .then(courses => res.json(courses))
        .catch(err => res.status(500).json({ error: "Failed to fetch courses" }));
});

app.post("/courses",  upload.single("image") ,(req, res) => {
    try{
        const { title, description, instructor, duration, image } = req.body;
        // Handle image upload and save the file path using multer
       
        const imagePath = "http://localhost:5000/uploads/" + req.file.filename;
    
        const newCourse = new Course({
            title,
            description,
            instructor,
            duration,
            image: imagePath
        });

        newCourse.save()
            .then(() => {
                console.log("Course created successfully");
            })
            .catch(err => {
                console.error("Failed to create course", err);
                res.status(400).json({ error: "Failed to create course" });
            });

        return res.status(201).json({ message: "Course created successfully", course: newCourse });

    }catch(err){
        console.error("Failed to create course", err);
        res.status(500).json({ error: "Failed to create course" });
    }
});

app.get("/courses/:id", (req, res) => {
    const courseId = req.params.id;
    Course.findById(courseId)
        .then(course => {
            if (!course) {
                return res.status(404).json({ error: "Course not found" });
            }
            res.json(course);
        })
        .catch(err => res.status(500).json({ error: "Failed to fetch course" }));
});

app.listen(PORT, () => {
  console.log(`Server is running on port => localhost::${PORT}`);
});