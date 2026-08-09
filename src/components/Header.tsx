import {
  Search,
  History,
  LogIn,
  LogOut,
  Menu,
  X
} from 'lucide-react';

import { useState } from 'react';

import {
  signInWithGoogle,
  logout
} from '../firebase';

interface HeaderProps {
  user: any;
  onHowItWorks: () => void;
  onAbout: () => void;
  onHistory: () => void;
}

export default function Header({
  user,
  onHowItWorks,
  onAbout,
  onHistory
}: HeaderProps) {

  const [isMenuOpen, setIsMenuOpen] =
    useState(false);


  const closeMenu = () => {
    setIsMenuOpen(false);
  };


  return (

    <header className="bg-white border-b border-neutral-200 sticky top-0 z-40">

      {/* MAIN HEADER */}

      <div className="w-full px-4 sm:px-6 h-16 flex items-center justify-between">

        {/* BRAND */}

        <div className="flex items-center gap-2 shrink-0">

          <div className="bg-indigo-600 p-2 rounded-lg">

            <Search className="w-5 h-5 text-white" />

          </div>

          <h1 className="text-xl font-semibold tracking-tight text-neutral-900">

            BrandLens

          </h1>

        </div>


        {/* DESKTOP NAVIGATION */}

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-neutral-500">

          <button
            onClick={onHowItWorks}
            className="hover:text-neutral-900 transition-colors"
          >
            How it works
          </button>


          <button
            onClick={onAbout}
            className="hover:text-neutral-900 transition-colors"
          >
            About
          </button>


          {user ? (

            <>

              <button
                onClick={onHistory}
                className="hover:text-neutral-900 transition-colors flex items-center gap-1"
              >

                <History className="w-4 h-4" />

                History

              </button>


              <button
                onClick={logout}
                className="hover:text-neutral-900 transition-colors flex items-center gap-1"
              >

                <LogOut className="w-4 h-4" />

                Logout

              </button>

            </>

          ) : (

            <button
              onClick={signInWithGoogle}
              className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors flex items-center gap-2"
            >

              <LogIn className="w-4 h-4" />

              Login

            </button>

          )}

        </nav>


        {/* MOBILE MENU BUTTON */}

        <button
          onClick={() =>
            setIsMenuOpen(!isMenuOpen)
          }
          className="md:hidden p-2 rounded-lg text-neutral-600 hover:bg-neutral-100 transition-colors"
          aria-label="Toggle menu"
        >

          {isMenuOpen ? (

            <X className="w-6 h-6" />

          ) : (

            <Menu className="w-6 h-6" />

          )}

        </button>

      </div>


      {/* MOBILE MENU */}

      {isMenuOpen && (

        <div className="md:hidden border-t border-neutral-100 bg-white">

          <nav className="px-4 py-3 flex flex-col gap-1">

            <button
              onClick={() => {
                onHowItWorks();
                closeMenu();
              }}
              className="w-full text-left px-3 py-3 rounded-lg text-sm font-medium text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900 transition-colors"
            >
              How it works
            </button>


            <button
              onClick={() => {
                onAbout();
                closeMenu();
              }}
              className="w-full text-left px-3 py-3 rounded-lg text-sm font-medium text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900 transition-colors"
            >
              About
            </button>


            {user ? (

              <>

                <button
                  onClick={() => {
                    onHistory();
                    closeMenu();
                  }}
                  className="w-full text-left px-3 py-3 rounded-lg text-sm font-medium text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900 transition-colors flex items-center gap-2"
                >

                  <History className="w-4 h-4" />

                  History

                </button>


                <button
                  onClick={() => {
                    logout();
                    closeMenu();
                  }}
                  className="w-full text-left px-3 py-3 rounded-lg text-sm font-medium text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900 transition-colors flex items-center gap-2"
                >

                  <LogOut className="w-4 h-4" />

                  Logout

                </button>

              </>

            ) : (

              <button
                onClick={() => {
                  signInWithGoogle();
                  closeMenu();
                }}
                className="w-full mt-1 px-3 py-3 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition-colors flex items-center gap-2 justify-center text-sm font-medium"
              >

                <LogIn className="w-4 h-4" />

                Login

              </button>

            )}

          </nav>

        </div>

      )}

    </header>

  );
}