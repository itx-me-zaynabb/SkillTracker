import { motion } from "framer-motion";

const courses = [
  {
    title: "Advanced React Patterns",
    rating: 4.8,
    students: "12k",
    duration: "6 weeks",
    icon: "⚛️"
  },
  {
    title: "TypeScript Mastery",
    rating: 4.7,
    students: "9k",
    duration: "5 weeks",
    icon: "📘"
  },
  {
    title: "Framer Motion Animations",
    rating: 4.9,
    students: "7k",
    duration: "4 weeks",
    icon: "✨"
  }
];

export default function TrendingCourses() {
  return (
    <section className="py-20 px-6">
      
      <h2 className="text-3xl font-bold text-center mb-12">
        Trending Courses
      </h2>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {courses.map((course, i) => (
          
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
            whileHover={{ scale: 1.05 }}
            className="glass-card text-center group"
          >

            {/* Icon */}
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4 }}
              className="text-4xl mb-4"
            >
              {course.icon}
            </motion.div>

            {/* Title */}
            <h3 className="text-xl font-semibold mb-3">
              {course.title}
            </h3>

            {/* Rating */}
            <p className="text-muted mb-1">
              ⭐ {course.rating} Rating
            </p>

            {/* Students */}
            <p className="text-muted mb-1">
              👥 {course.students} Students
            </p>

            {/* Duration */}
            <p className="text-muted mb-5">
              ⏳ {course.duration}
            </p>

            {/* Button */}
            <button className="btn-accent group-hover:scale-105 transition">
              Enroll Now
            </button>

          </motion.div>
        ))}
      </div>
    </section>
  );
}