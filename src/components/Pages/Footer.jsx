import React from "react";
import logo from "../../assets/logo.png";
import {
  FaFacebookF,
  FaLinkedinIn,
  FaTwitter,
  FaYoutube,
  FaInstagram,
} from "react-icons/fa";
import { Link } from "react-router";

const Footer = () => {
  return (
    <footer className="bg-[#A294F9] text-base-content mt-5 py-10 px-4 ">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
        <div className="flex flex-col items-center md:items-start space-y-4">
          <img src={logo} alt="Nexz Hobby" className="w-40" />
          <p className="text-sm">
            Nexz Hobby – Connect, share, and grow your passions with Us.
          </p>
        </div>

        <div className="flex flex-col space-y-2 items-center md:items-start">
          <h3 className="font-bold text-lg">Quick Links</h3>
          <Link to="/" className="link link-hover">
            Home
          </Link>
          <Link to="/groups" className="link link-hover">
            Groups
          </Link>
          <Link to="/login" className="link link-hover">
            Login
          </Link>
          <Link to="/register" className="link link-hover">
            Register
          </Link>
        </div>

        <div className="flex flex-col items-center md:items-start space-y-4">
          <h3 className="font-bold text-lg">Follow Us</h3>
          <div className="flex space-x-4 text-xl">
            <a
              href="https://facebook.com"
              target="_blank"
              className="hover:text-primary"
            >
              <FaFacebookF />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              className="hover:text-primary"
            >
              <FaTwitter />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              className="hover:text-primary"
            >
              <FaInstagram />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              className="hover:text-primary"
            >
              <FaLinkedinIn />
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              className="hover:text-primary"
            >
              <FaYoutube />
            </a>
          </div>
        </div>
      </div>

      <div className="text-center mt-10 text-sm border-t border-base-300 pt-4">
        &copy; {new Date().getFullYear()}{" "}
        <span className="font-semibold text-primary">Nexz Hobby</span> — Full
        fill your hobby.
      </div>
    </footer>
  );
};

export default Footer;
