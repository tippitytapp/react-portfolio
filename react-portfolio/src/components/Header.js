import React from 'react';
import { Link } from "react-router-dom";

function Header(){
    return (
      <div className="header">
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
          <Link to="/" className="navbar-brand">Marc Tapp</Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarText"
            aria-controls="navbarText"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarText">
            <ul className="navbar-nav me-auto">
              <li className="nav-item active">
                <Link to="/" className="nav-link">
                  Home <span className="visually-hidden">(current)</span>
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/about" className="nav-link">
                  About
                </Link>
              </li>
              <li className="nav-item dropdown">
                {/* <a className="nav-link" download href={resume}>
                  Download Resume
                </a> */}
                <Link
                  to="/resume"
                  className="nav-link dropdown-toggle"
                  data-bs-toggle="dropdown"
                  aria-haspopup="true"
                  aria-expanded="false"
                >
                  Resume
                </Link>
              </li>
              <li className="nav-item">
                <a
                  className="nav-link"
                  href="https://www.github.com/tippitytapp"
                  target="_blank"
                >
                  <i className="fab fa-github"></i>&nbsp;Github
                </a>
              </li>
              <li className="nav-item">
                <a
                  className="nav-link"
                  href="https://www.linkedin.com/in/marctapp"
                  target="_blank"
                >
                  <i className="fab fa-linkedin"></i>&nbsp;LinkedIn
                </a>
              </li>
              <li className="nav-item">
                <a
                  className="nav-link"
                  href="https://www.twitter.com/tappmarcalan"
                  target="_blank"
                >
                  <i className="fab fa-twitter"></i>&nbsp;Twitter
                </a>
              </li>
            </ul>
            <span className="navbar-text">Full Stack Development</span>
          </div>
        </nav>
      </div>
    );
}

export default Header;