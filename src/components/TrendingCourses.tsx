import { useState } from "react";
import { motion } from "framer-motion";

const courses = [
  {
    title: "Advanced React Patterns",
    rating: 4.8,
    students: 12000,
    duration: "6 weeks",
    level: "Advanced",
    icon: "⚛️"
  },
  {
    title: "TypeScript Mastery",
    rating: 4.7,
    students: 9000,
    duration: "5 weeks",
    level: "Intermediate",
    icon: "📘"
  },
  {
    title: "Framer Motion Animations",
    rating: 4.9,
    students: 7000,
    duration: "4 weeks",
    level: "Intermediate",
    icon: "✨"
  }
];

export default function TrendingCourses() {
  const [search, setSearch] = useState("");
  const [favorites, setFavorites] = useState<number[]>([]);

  const toggleFavorite = (index: number) => {
    if (favorites.includes(index)) {
      setFavorites(favorites.filter((i) => i !== index));
    } else {
      setFavorites([...favorites, index]);
    }
  };

  const filteredCourses = courses.filter((c) =>
    c.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="py-20 px-6">

      {/* Heading */}
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Trending Courses
        </h2>

        {/* Search */}
        <input
          type="text"
          placeholder="Search courses..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="px-4 py-2 rounded-lg bg-white/10 border border-white/10 text-white outline-none focus:border-cyan-400 w-full max-w-md"
        />
      </div>

      {/* Courses */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">

        {filteredCourses.map((course, i) => {

          const isFav = favorites.includes(i);

          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.15 }}
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
              className="
              relative
              bg-gradient-to-br
              from-[#112D50]
              to-[#0B1E3D]
              border border-cyan-400/20
              rounded-2xl
              p-6
              backdrop-blur-lg
              shadow-md
              hover:shadow-[0_0_25px_rgba(0,255,255,0.25)]
              transition
              "
            >

              {/* Favorite */}
              <button
                onClick={() => toggleFavorite(i)}
                className="absolute top-4 right-4 text-xl"
              >
                {isFav ? "⭐" : "☆"}
              </button>

              {/* Icon */}
              <motion.div
                animate={{ rotate: [0, 8, -8, 0] }}
                transition={{ repeat: Infinity, duration: 4 }}
                className="text-4xl mb-4"
              >
                {course.icon}
              </motion.div>

              {/* Title */}
              <h3 className="text-xl font-semibold mb-3 text-white">
                {course.title}
              </h3>

              {/* Level */}
              <span className="text-xs px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300">
                {course.level}
              </span>

              <div className="mt-4 space-y-1 text-sm text-gray-300">

                <p>⭐ {course.rating} Rating</p>

                <p>👥 {(course.students / 1000).toFixed(0)}k Students</p>

                <p>⏳ {course.duration}</p>

              </div>

              {/* Button */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="
                mt-6
                w-full
                py-2
                rounded-lg
                bg-gradient-to-r
                from-cyan-400
                to-blue-500
                text-black
                font-semibold
                hover:shadow-[0_0_20px_rgba(0,255,255,0.4)]
                transition
                "
              >
                Enroll Now
              </motion.button>

            </motion.div>
          );
        })}
      </div>
    </section>
  );
}