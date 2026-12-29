function Footer() {
  return (
    <footer className="bg-gray-950 text-white pt-14 pb-6">
      <div className="max-w-6xl mx-auto px-6">

        {/* Main Footer */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 pb-10">

          {/* Profile */}
          <div>
            <h2 className="text-2xl font-bold text-blue-400">
              Udhaya Vadivel
            </h2>

            <p className="text-gray-400 mt-3 leading-relaxed text-sm">
              Aspiring Full Stack Developer passionate about building
              responsive web applications and solving problems through code.
            </p>

            <p className="text-gray-500 text-sm mt-4">
              React | JavaScript | Node.js | Tailwind CSS
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>

            <div className="flex flex-col gap-3 text-sm text-gray-400">
              <a href="#home" className="hover:text-blue-400 transition">Home</a>
              <a href="#about" className="hover:text-blue-400 transition">About</a>
              <a href="#projects" className="hover:text-blue-400 transition">Projects</a>
              <a href="#skills" className="hover:text-blue-400 transition">Skills</a>
              <a href="#resume" className="hover:text-blue-400 transition">Resume</a>
            </div>
          </div>

          {/* Coding & Social */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Explore More</h3>

            <div className="flex flex-col gap-3 text-sm text-gray-400">
              <a href="#tracker" className="hover:text-blue-400 transition">DSA Tracker</a>
              <a href="#coding-activity" className="hover:text-blue-400 transition">Coding Activity</a>
              <a
                href="https://github.com/udhaya1996v"
                target="_blank"
                rel="noreferrer"
                className="hover:text-blue-400 transition"
              >
                GitHub Profile ↗
              </a>
              <a
                href="https://www.linkedin.com/in/udhaya-vadivel/"
                target="_blank"
                rel="noreferrer"
                className="hover:text-blue-400 transition"
              >
                LinkedIn Profile ↗
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-800 pt-6 flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="text-gray-500 text-xs text-center">
            © {new Date().getFullYear()} Udhaya Vadivel. All rights reserved.
          </p>

          <p className="text-gray-500 text-xs">
            Built with React & Tailwind CSS 💙
          </p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;