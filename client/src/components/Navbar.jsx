import { BookOpenCheck, LogOut } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    toast.success("Signed out");
    navigate("/login");
  };

  return (
    <header className="border-b border-line bg-surface">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
        <div className="flex items-center gap-2">
          <BookOpenCheck className="h-6 w-6 text-accent" strokeWidth={2.2} />
          <span className="font-display text-lg font-semibold tracking-tight text-ink">
            Ledger
          </span>
        </div>

        {user && (
          <div className="flex items-center gap-4">
            <span className="hidden font-mono text-xs text-ink-soft sm:inline">
              {user.email}
            </span>
            <button
              onClick={handleLogout}
              className="flex items-center gap-1.5 rounded-card border border-line bg-surface px-3 py-1.5 text-sm font-medium text-ink-soft transition hover:border-rose hover:text-rose"
            >
              <LogOut className="h-4 w-4" />
              Log out
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
