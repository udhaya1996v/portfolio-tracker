function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-8">
      <div className="container">
        <div className="flex flex-col md:flex-row justify-between items-center gap-5">
          <div className="text-center md:text-left">
            <h2 className="text-xl font-bold text-blue-400">Udhaya Vadivel</h2>
            <p className="text-gray-400 text-sm mt-1">
              Aspiring Full Stack Developer
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-5 text-sm text-gray-300">
            <a href="#home" className="hover:text-blue-400 transition">
              Home
            </a>
            <a href="#projects" className="hover:text-blue-400 transition">
              Projects
            </a>
            <a href="#skills" className="hover:text-blue-400 transition">
              Skills
            </a>
            <a href="#tracker" className="hover:text-blue-400 transition">
              Tracker
            </a>
            <a href="#resume" className="hover:text-blue-400 transition">
              Resume
            </a>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-6 pt-5 text-center">
          <p className="text-gray-400 text-xs">
            © {new Date().getFullYear()} Udhaya Vadivel. All rights reserved.
            Built with React & Tailwind CSS 💙
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
