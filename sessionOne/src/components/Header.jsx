import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="flex items-center justify-between p-4 bg-gray-800 text-white">
      <div className="logo">LOGO</div>

      <nav>
        <ul className="flex space-x-4 ">
          <li><Link to={"/"} >Home</Link></li>
          <li><Link to={"/courses"}>Courses</Link></li>
          <li><Link to={"/about"}>About</Link></li>
        
        </ul>
      </nav>
    </header>
  );
}