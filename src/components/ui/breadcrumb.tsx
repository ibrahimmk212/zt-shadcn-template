import { Link, useLocation } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Breadcrumb() {
  const location = useLocation();
  const pathnames = location.pathname.split("/").filter((x) => x);

  return (
    <nav className="flex items-center text-sm text-gray-500 dark:text-gray-400">
      <Link to="/" className="hover:text-primary">
        Home
      </Link>
      {pathnames.map((value, index) => {
        const to = `/${pathnames.slice(0, index + 1).join("/")}`;
        const isLast = index === pathnames.length - 1;

        return (
          <div key={to} className="flex items-center">
            <ChevronRight className="w-4 h-4 mx-1" />
            {isLast ? (
              <span className="font-medium text-gray-900 dark:text-gray-100 capitalize">
                {decodeURIComponent(value)}
              </span>
            ) : (
              <Link
                to={to}
                className={cn(
                  "hover:text-primary capitalize transition-colors"
                )}
              >
                {decodeURIComponent(value)}
              </Link>
            )}
          </div>
        );
      })}
    </nav>
  );
}
