
import { NavLink } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="bg-zinc-950 border-b border-zinc-800 px-8 py-4 flex justify-between items-center sticky top-0 z-50">
      <NavLink to="/" className="text-xl font-bold tracking-wider text-white">
        Media<span className="text-indigo-500">Vault</span>
      </NavLink>

      <div className="flex gap-8 text-sm font-medium">
        <NavLink to="/" className="text-gray-400 hover:text-white transition">
          Home
        </NavLink>
        <NavLink to="/collection" className="text-gray-400 hover:text-white transition">
          Collection
        </NavLink>
      </div>
    </nav>
  );
};

export default Navbar;

