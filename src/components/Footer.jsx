import React from "react";
import {
  FaCanadianMapleLeaf,
  FaFacebook,
  FaInstagram,
  FaPinterest,
  FaTwitter,
} from "react-icons/fa";
import { Link } from "react-router";

const Footer = () => {
  return (
    <div>
      <footer className="footer footer-horizontal footer-center bg-accent text-secondary font-semibold rounded p-10">
        <nav>
          <Link
            to={"/"}
            className="flex items-center text-xl text-secondary"
          >
            <FaCanadianMapleLeaf className="w-[150px] h-[75px] -ml-10" />
            <h2 className="font-bold text-3xl lg:text-4xl -ml-7">
              GreenNest
            </h2>
          </Link>
        </nav>
        <nav className="grid grid-flow-col gap-4">
          <Link to={"/about-us"}>About us</Link>
          <Link to={"/contact"}>Contacts</Link>
          <Link to={"/privacy-policy"}>Privacy policy</Link>
        </nav>
        <nav>
          <div className="flex h-10 gap-4">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-secondary hover:text-green-900"
            >
              <FaFacebook className="h-full w-full" />
            </a>

            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-secondary hover:text-green-900"
            >
              <FaInstagram className="h-full w-full" />
            </a>

            <a
              href="https://pinterest.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-secondary hover:text-green-900"
            >
              <FaPinterest className="h-full w-full" />
            </a>

            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-secondary hover:text-green-900"
            >
              <FaTwitter className="h-full w-full" />
            </a>
          </div>
        </nav>
        <aside>
          <p>
            Copyright © {new Date().getFullYear()} - All right reserved-
            Green-Nest.
          </p>
        </aside>
      </footer>
    </div>
  );
};

export default Footer;
