import React from "react";
import { mobileNavigation } from "../Constants/navigation";
import { NavLink } from "react-router-dom";

const MobileNavigation = () => {
  return (
    <section className="lg:hidden h-14 bg-neutral-600 bg-opacity-60 backdrop-blur-2xl fixed bottom-0 w-full">
      <div className="flex items-center justify-evenly h-full text-neutral-400">
        {mobileNavigation.map((nav, index) => {
          return (
            <NavLink
              to={nav.href}
              key={index}
              className={({ isActive }) =>
                `px-3 flex h-full items-center flex-col justify-center focus:-translate-y-2 transition-all focus:scale-110 duration-300 ${
                  isActive && "text-neutral-100"
                }`
              }
            >
              <div className="hover:text-neutral-100 transition-all duration-200">
                {nav.icon}
              </div>
            </NavLink>
          );
        })}
      </div>
    </section>
  );
};

export default MobileNavigation;
