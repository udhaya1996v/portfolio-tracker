
function Navbar() {
  const links = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Projects", href: "#projects" },
    { name: "Skills", href: "#skills" },
    { name: "Resume", href: "#resume" },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-gray-100 bg-white/95 backdrop-blur-md">
      <div className="container mx-auto flex flex-wrap items-center justify-between gap-4 px-4 py-4">

        {/* Developer title */}
        <div className="whitespace-nowrap">
          <h1 className="text-xl font-extrabold tracking-tight text-gray-900">
            Udhaya <span className="text-blue-600">Vadivel.</span>
          </h1>
          <p className="text-xs font-medium tracking-wider text-gray-500">
            FULL STACK DEVELOPER
          </p>
        </div>

        {/* Navigation links */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="rounded-full px-4 py-2 text-sm font-semibold text-gray-600 transition-all duration-300 hover:bg-blue-50 hover:text-blue-600"
            >
              {link.name}
            </a>
          ))}

          <a
            href="#tracker"
            className="rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-200 transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-700"
          >
            DSA Tracker
          </a>

          <a
            href="#coding-activity"
            className="rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-purple-200 transition-all duration-300 hover:-translate-y-0.5 hover:from-purple-700 hover:to-indigo-700"
          >
            Coding Activity
          </a>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
