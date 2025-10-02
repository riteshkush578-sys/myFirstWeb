import React from "react";

// Example courses data
const courses = [
  {
    id: 1,
    title: "Class 10th (CBSE BOARD)",
    description: `1. Complete syllabus 2.  weakly test 3. monthly test  4.pyq solved`,
    batch: "Evening Batch",
    
    price: "₹499",
    latestUpdate: "2 days ago",
  },
  {
    id: 2,
    title: `Python Programming {comming soon...}`,
    description: "Beginner to advanced Python course",
    batch: "Morning Batch",
    price: "₹1999",
    tests: 10,
    latestUpdate: "2 days ago",
  },
  
  {
    id: 3,
    title: "Web Development {comming soon...}",
    description: "HTML, CSS, JS, React course",
    batch: "Evening Batch",
    price: "₹299",
    tests: 12,
    latestUpdate: "1 day ago",
  },
  {
    id: 4,
    title: "Data Science {comming soon...}",
    description: "Python, Pandas, Machine Learning",
    batch: "Weekend Batch",
    price: "$299",
    tests: 8,
    latestUpdate: "5 days ago",
  },
];

const ViewCourses = () => {
  return (
    <div className="min-h-screen bg-gray-100 p-5">
      <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
        View Courses
      </h1>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {courses.map((course) => (
          <div
            key={course.id}
            className="bg-white rounded-xl shadow-lg p-6 flex flex-col justify-between hover:shadow-2xl transition"
          >
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">
                {course.title}
              </h2>
              <p className="text-gray-600 mb-3">{course.description}</p>
              <p className="text-gray-500 text-sm">Batch: {course.batch}</p>
              <p className={`${ course.id==1 ? "hidden" : "" } text-gray-500 text-sm`} >
                Tests/PYQs: {course.tests}
              </p>
              <p className="text-gray-500 text-sm">
                Latest Update: {course.latestUpdate}
              </p>
            </div>

            <div className="mt-4 flex justify-between items-center">
              <span className="text-lg font-bold text-indigo-600">
                {course.price}
              </span>
              <button className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 transition">
                Enroll
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ViewCourses;
