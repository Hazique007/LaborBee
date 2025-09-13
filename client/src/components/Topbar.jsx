import { useNavigate } from "react-router-dom";
import { FaArrowLeft, FaSearch, FaShareAlt } from "react-icons/fa";

export default function TopBar() {
  const navigate = useNavigate();

  return (
    <div className="flex items-center justify-between px-4 py-3 bg-[#E7E7E7] shadow-md border-b border-gray-200">
      
      {/* Back Icon */}
      <div onClick={() => navigate(-1)} className="text-xl text-black cursor-pointer">
        <FaArrowLeft />
      </div>

      {/* Right Icons */}
      <div className="flex items-center gap-4">
        <FaSearch className="text-xl text-gray-700 cursor-pointer" />
        <FaShareAlt className="text-xl text-gray-700 cursor-pointer" />
      </div>
    </div>
  );
}
