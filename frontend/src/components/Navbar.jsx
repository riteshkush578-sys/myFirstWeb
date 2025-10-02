import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-blue-600 text-white p-4 flex justify-between">
      <div className="font-bold text-lg">My Portfolio</div>
      <div className="space-x-4">
        <Link to="/" className="hover:text-gray-200">Home</Link>
        <Link to="/academic" className="hover:text-gray-200">Academic</Link>
        <Link to="/viewCourses" className="hover:text-gray-200">viewCourses</Link>
      </div>
    </nav>
  );
}
