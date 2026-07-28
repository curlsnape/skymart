import {
  FaShoppingBag,
  FaGithub,
  FaTwitter,
  FaInstagram,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-black text-gray-400 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-2">
          <FaShoppingBag className="text-violet-500 text-xl" />
          <span className="text-xl font-semibold text-white">
            Sky<span className="text-violet-500">Mart</span>
          </span>
        </div>

        <div className="flex gap-6 text-lg">
          <a href="#" className="hover:text-violet-400 transition-colors">
            <FaGithub />
          </a>
          <a href="#" className="hover:text-violet-400 transition-colors">
            <FaTwitter />
          </a>
          <a href="#" className="hover:text-violet-400 transition-colors">
            <FaInstagram />
          </a>
        </div>
      </div>

      <div className="border-t border-white/5 py-5 text-center text-sm">
        © 2026 SkyMart. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
