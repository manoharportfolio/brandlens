import { Search } from 'lucide-react';

export default function Footer() {

  return (

    <footer className="bg-white border-t border-neutral-200 mt-auto">

      <div className="w-full px-4 sm:px-6 py-6">

        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">

          {/* BRAND */}

          <div className="flex items-center gap-2 shrink-0">

            <Search className="w-4 h-4 text-indigo-600" />

            <span className="text-sm font-semibold text-neutral-900">
              BrandLens
            </span>

          </div>


          {/* COPYRIGHT */}

          <p className="text-xs sm:text-sm text-neutral-500 text-center">

            &copy; {new Date().getFullYear()} BrandLens.
            <span className="hidden sm:inline">
              {' '}All rights reserved.
            </span>

          </p>


          {/* LINKS */}

          <div className="flex items-center gap-4 text-xs sm:text-sm text-neutral-500">

            <a
              href="#"
              className="hover:text-neutral-900 transition-colors"
            >
              Privacy
            </a>

            <a
              href="#"
              className="hover:text-neutral-900 transition-colors"
            >
              Terms
            </a>

          </div>

        </div>

      </div>

    </footer>

  );
}