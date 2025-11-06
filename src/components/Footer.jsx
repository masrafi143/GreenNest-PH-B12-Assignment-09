import React from "react";
import { FaFacebook, FaInstagram, FaPinterest, FaTwitter } from "react-icons/fa";

const Footer = () => {
  return (
    <div>
      <footer className="footer footer-horizontal footer-center bg-accent text-secondary font-semibold rounded p-10">
        <nav className="grid grid-flow-col gap-4">
          <a className="link link-hover">About us</a>
          <a className="link link-hover">Contact</a>
          <a className="link link-hover">Privacy Policy</a>
        </nav>
        <nav>
          <div className="flex h-10 gap-4">
            <FaFacebook className="h-full w-full"/>
            <FaInstagram className="h-full w-full"/>
            <FaPinterest className="h-full w-full"/>
            <FaTwitter className="h-full w-full"/>
          </div>
        </nav>
        <aside>
          <p>
            Copyright © {new Date().getFullYear()} - All right reserved- Green-Nest.
          </p>
        </aside>
      </footer>
    </div>
  );
};

export default Footer;
