
import { Star, Clock } from "lucide-react";

function CourseCard({ title, instructor, price, rating, image, category }) {
  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition">

      <img
        src={image}
        alt={title}
        className="w-full h-48 object-cover"
      />

      <div className="p-5">
        <span className="text-purple-600 text-sm font-semibold">
          {category}
        </span>

        <h3 className="text-xl font-bold mt-2 text-gray-800">
          {title}
        </h3>

        <p className="text-gray-500 mt-2">
          By {instructor}
        </p>

        <div className="flex items-center justify-between mt-4">
          <span className="flex items-center gap-1 text-yellow-500">
            <Star size={17} fill="currentColor" />
            {rating}
          </span>

          <span className="font-bold text-purple-700">
            ₹{price}
          </span>
        </div>

      </div>
    </div>
  );
}

export default CourseCard;
