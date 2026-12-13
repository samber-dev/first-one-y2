"use client";

import { Suspense } from "react";
import MobileNavbarComponent from "./MobileNavbarComponent";
import WindowNavbarComponent from "./WindowNavbarComponent";

const NavbarComponent = () => {
  return (
    <section>
      <div className="container">
        <nav className="flex items-center justify-between">
          <Suspense fallback={null}>
            {/* Window */}
            <WindowNavbarComponent />

            {/* Mobile */}
            <MobileNavbarComponent />
          </Suspense>
        </nav>
      </div>
    </section>
  );
};

export { NavbarComponent };