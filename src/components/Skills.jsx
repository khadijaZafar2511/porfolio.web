

const skillsData = [
  { name: "HTML", icon: "/assets/html.png" },
  { name: "CSS", icon: "/assets/css.png" },
  { name: "JavaScript", icon: "/assets/java.png" },
  { name: "React.js", icon: "/assets/react.png" },
  { name: "Next.js", icon: "/assets/next.png" },
  { name: "Express.js", icon: "/assets/expressjs.png" },
  { name: "MongoDB", icon: "/assets/mongodb.png" },
  { name: "GitHub", icon: "/assets/github.png" },
];

export default function Skills() {
  return (
    <section className="w-full min-h-screen mt-16 bg-black/95 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      {/* Main Card Container */}
      <div className="w-full max-w-5xl bg-[#141414] border border-gray-800 rounded-2xl shadow-[0_0_25px_rgba(255,255,255,0.08)] overflow-hidden flex flex-col">
        
        {/* Header Section */}
        <div className="w-full bg-[#202020] border-b border-gray-800 px-6 py-8 md:px-12 text-center">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight mb-3">
            What I Do
          </h1>
          <p className="text-xs sm:text-sm md:text-base text-gray-300 max-w-2xl mx-auto leading-relaxed">
            I am a Full Stack Web Developer skilled in HTML, CSS, JavaScript,
            and modern frameworks like React. I build scalable backend
            solutions using Node.js, Express.js, and MongoDB, following best
            practices with Git &amp; GitHub.
          </p>
        </div>

        {/* Skills Grid Section */}
        <div className="w-full p-6 sm:p-10 md:p-12">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {skillsData.map((skill) => (
              <div
                key={skill.name}
                className="group bg-[#202020] border border-gray-800 hover:border-gray-600 rounded-xl p-5 flex flex-col items-center justify-center gap-3 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg hover:shadow-black/50"
              >
                <div className="w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center">
                  <img
                    src={skill.icon}
                    alt={`${skill.name} logo`}
                    className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-110"
                  />
                </div>
                <span className="text-xs sm:text-sm font-semibold text-gray-200 tracking-wider uppercase">
                  {skill.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Section */}
        <div className="w-full bg-[#202020] border-t border-gray-800 py-4 text-center">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-widest uppercase">
            Skills
          </h2>
        </div>

      </div>
    </section>
  );
}
