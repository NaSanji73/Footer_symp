import React from "react";

const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-white border border-red-700">

      {/* Terminal Top Bar */}
      <div className="flex justify-between items-center px-6 py-3 border-b border-red-700 text-red-600 text-sm tracking-widest">
      <div className="flex space-x-2">
        {/* Solid Red */}
        <div className="w-3 h-3 bg-red-600 rounded-full"></div>
        {/* Gradient Circle 1 */}
        <div className="w-3 h-3 rounded-full bg-gradient-to-br from-pink-500 via-red-500 to-yellow-500"></div>
        {/* Gradient Circle 2 */}
        <div className="w-3 h-3 rounded-full bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600"></div>
      </div>
        <div>user@Celista-2K26</div>
      </div>

      <div className="px-16 py-10 space-y-10">

        {/* ROW 1 — Title + Right Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14">

          {/* LEFT: Title + Terminal */}
          <div>
            <h1 className="text-5xl text-red-600 font-bold mb-5 leading-tight">
              root@host:~$ CELISTA-2K26
            </h1>

            <div className="space-y-2 text-gray-400">
              <p>
                Initializing <span className="text-red-500">red chip</span>...
              </p>
              <p>
                &gt; Loading crimson modules...{" "}
                <span className="text-green-500">Done.</span>
              </p>
              <p>
                &gt; Establishing connection to database...{" "}
                <span className="text-green-500">Success</span>
              </p>
            </div>
          </div>

          {/* RIGHT: System + Nav + Social */}
          <div className="grid grid-cols-1 md:grid-cols-10 gap-10">

            {/* SYSTEM INFO */}
            <div className="md:col-span-4">
              <h2 className="text-red-600 mb-3 font-semibold">
                ./System_Info
              </h2>
              <div className="space-y-2 text-gray-300 text-sm">
                <p>
                  <span className="text-red-500">SYMPOSIUM:</span> Celista 2K26
                </p>
                <p>
                  <span className="text-red-500">DEPT:</span> AI & DS
                </p>
                <p>
                  <span className="text-red-500">COLLEGE:</span>{" "}
                  Meenakshi Sundararajan Engineering College
                </p>
                <p>
                  <span className="text-red-500">STATUS:</span>{" "}
                  <span className="text-green-500">● Online</span>
                </p>
              </div>
            </div>

            {/* NAVIGATION */}
            <div className="md:col-span-3">
              <h2 className="text-red-600 mb-3 font-semibold">
                ./Navigation
              </h2>
              <ul className="space-y-2 text-gray-300 text-sm">
                <li>Home</li>
                <li>About</li>
                <li>Events</li>
                <li>Location</li>
                <li>Credits</li>
              </ul>
            </div>

            {/* SOCIAL */}
            <div className="md:col-span-3">
              <h2 className="text-red-600 mb-3 font-semibold">
                ./Social_Handles
              </h2>
              <ul className="space-y-2 text-gray-300 text-sm">
                <li>@ Instagram</li>
                <li>@ YouTube</li>
              </ul>
            </div>

          </div>
        </div>

        {/* ROW 2 — FULL WIDTH MAP */}
        <div className="border border-red-700 rounded-md overflow-hidden">
          <iframe
            src="https://maps.google.com/maps?q=Meenakshi%20Sundararajan%20Engineering%20College&t=&z=15&ie=UTF8&iwloc=&output=embed"
            className="w-full h-72"
            loading="lazy"
          ></iframe>
        </div>

        {/* ROW 3 — ADDRESS */}
        <p className="text-gray-400 text-sm">
          // 363, Arcot Road, Kodambakkam, Chennai, Tamil Nadu 600024
        </p>

      </div>

      {/* Bottom */}
      <div className="border-t border-red-700 text-center py-4 text-red-600 text-sm">
        ./Legal &nbsp;&nbsp;&nbsp; ./Contact_Us
      </div>

    </footer>
  );
};

export default Footer;