function Navbar() {
  return (
    <nav className="w-full bg-white shadow-sm sticky top-0 z-50">
      <div className="container flex flex-wrap items-center justify-between gap-4 py-5">
        <h1 className="text-2xl font-bold text-blue-600">Udhaya Vadivel </h1>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-gray-700 font-medium">
          <a href="#home" className="hover:text-blue-600 transition">
            Home
          </a>
          <a href="#about" className="hover:text-blue-600 transition">
            About
          </a>
          <a href="#projects" className="hover:text-blue-600 transition">
            Projects
          </a>
          <a href="#skills" className="hover:text-blue-600 transition">
            Skills
          </a>
          <a href="#tracker" className="hover:text-blue-600 transition">
            Tracker
          </a>
          <a href="#resume" className="hover:text-blue-600 transition">
            Resume
          </a>
          <a href="#github" className="hover:text-blue-600 transition">
            GitHub
          </a>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
