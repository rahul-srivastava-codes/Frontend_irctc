import { Link } from "react-router-dom";
export default function Navbar() {
  return (
    <nav className="bg-blue-900 text-white px-6 py-4">
      <div className="flex justify-between items-center">
        
        {/* Logo / Title */}
        <div>
          <h1 className="text-2xl font-bold">
            🚆 Railway Reservation System
          </h1>
        </div>

        {/* Navigation Links */}
        <div>
          <ul className="flex gap-6">
            <li>
              <Link to="/" className="hover:text-yellow-300">
                Home
              </Link>
            </li>
            <li>
              <Link to="/search_trains" className="hover:text-yellow-300">
                Search Trains
              </Link>
            </li>
            <li>
              <Link to="/book_ticket" className="hover:text-yellow-300">
                Book Ticket
              </Link>
            </li>
            <li>
              <Link to="/pnr_status" className="hover:text-yellow-300">
                PNR Status
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-yellow-300">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Login Button */}
        <div>
          <button className="bg-yellow-500 text-black px-4 py-2 rounded hover:bg-yellow-400">
            <Link to={"/login"}>Login</Link>
          </button>
        </div>

      </div>
    </nav>
  );
}