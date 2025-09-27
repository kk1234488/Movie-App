import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="text-center bg-neutral-400 bg-opacity-20 text-white py-2 my-5">
      <div className="flex items-center h-24 justify-center gap-4">
        <Link to="/">About</Link>
        <Link to="/">Contact</Link>
      </div>
      <p className="text-sm">Created By a Coder Who has Bigger Dreams</p>
    </footer>
  );
};

export default Footer;
