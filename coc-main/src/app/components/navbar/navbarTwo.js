"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

import {
  LuSearch,
  BiBriefcaseAlt2,
  HiOutlinePresentationChartLine,
  AiOutlinePieChart,
  SiSimpleanalytics,
  BsPhone,
  FiAirplay,
  CgClapperBoard,
  ImLoop2,
  GiStamper,
  TbCoinBitcoin,
  RiCupLine,
  FiUser,
  ImImage,
  PiBracketsCurly,
  FiThumbsUp,
  TfiLayoutListThumb,
  AiOutlineShopping,
  LuBookMinus,
} from "../../assets/icons/vander";
import { IoRestaurantOutline } from "react-icons/io5";

export default function NavbarTwo({ navClass, manuClass, navDark }) {
  let [scroll, setScroll] = useState(false);
  let [isMenu, setisMenu] = useState(false);
  let [searchBox, setSearchBox] = useState(false);

  let [manu, setManu] = useState("");
  let pathname = usePathname();

  useEffect(() => {
    setManu(pathname);
    function scrollHandler() {
      setScroll(window.scrollY > 50);
    }
    if (typeof window !== "undefined") {
      window.addEventListener("scroll", scrollHandler);
      window.scrollTo(0, 0);
    }
    return () => {
      window.removeEventListener("scroll", scrollHandler);
    };
  }, [setManu]);

  // Toggle menu
  const toggleMenu = () => {
    setisMenu(!isMenu);
    if (document.getElementById("navigation")) {
      const anchorArray = Array.from(
        document.getElementById("navigation").getElementsByTagName("a")
      );
      anchorArray.forEach((element) => {
        element.addEventListener("click", (elem) => {
          const target = elem.target.getAttribute("href");
          if (target !== "") {
            if (elem.target.nextElementSibling) {
              var submenu = elem.target.nextElementSibling.nextElementSibling;
              submenu.classList.toggle("open");
            }
          }
        });
      });
    }
  };

  return (
    <>
      <header
        id="topnav"
        className={`${scroll ? "nav-sticky" : ""} ${navClass}`}
        style={{ backgroundColor: "#ffffff" }}
      >
        <div className="container">
          <Link className="logo" href="/">
            <img
              src="/images/bg/logo.jpeg"
              height={70}
              className="logo-light-mode"
              alt=""
              style={{ marginTop: "10px" }}
            />
            <img
              src="/images/au.f652eed91d8ba58a4968.webp"
              height={70}
              className="logo-dark-mode"
              alt=""
              style={{ marginTop: "10px" }}
            />
          </Link>

          <div className="menu-extras">
            <div className="menu-item">
              {/* <Link href="#" className={`navbar-toggle ${isMenu ? 'open' : ''}`} id="isToggle" onClick={() => toggleMenu()}>
                                <div className="lines">
                                    <span></span>
                                    <span></span>
                                    <span></span>
                                </div>
                            </Link> */}
              <button
                type="button"
                className={`navbar-toggle ${isMenu ? "open" : ""}`}
                onClick={toggleMenu}
              >
                <div className="lines">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </button>
            </div>
          </div>

          <div id="navigation" style={{ display: isMenu ? "block" : "none" }}>
            <ul className={manuClass} style={{ color: "#ffffff" }}>
              <li className={manu === "/page-contact" || "" ? "active" : ""}>
                <Link href="#" className="sub-menu-item navoptions text-dark">
                  Home
                </Link>
              </li>

              <li className={manu === "/page-contact" || "" ? "active" : ""}>
                <Link
                  href="#call-for-papers"
                  className="sub-menu-item text-dark"
                >
                  Call For Papers
                </Link>
              </li>

              <li className={manu === "/page-contact" || "" ? "active" : ""}>
                <Link
                  href="#submission-publication"
                  className="sub-menu-item text-dark"
                >
                  Submissions
                </Link>
              </li>

              <li className={manu === "/page-contact" || "" ? "active" : ""}>
                <Link
                  href="#registration-fee"
                  className="sub-menu-item text-dark"
                >
                  Registration
                </Link>
              </li>

              <li className={manu === "/page-contact" || "" ? "active" : ""}>
                <Link
                  href="#registration-dates"
                  className="sub-menu-item text-dark"
                >
                  Dates
                </Link>
              </li>

              <li className={manu === "/page-contact" || "" ? "active" : ""}>
                <Link href="#Committee" className="sub-menu-item text-dark">
                  Committee
                </Link>
              </li>

              <li className={manu === "/page-contact" || "" ? "active" : ""}>
                <Link href="#contact-us" className="sub-menu-item text-dark">
                  Contact us
                </Link>
              </li>
            </ul>
          </div>

          {/* <Link className="logo" href="/">
                        <span className="logo-light-mode">
                            <img src='/images/IEEE.png' height={70} className="l-dark" alt="" />
                            <img src='/images/IEEE.png' height={70} className="l-light" alt="" />
                        </span>
                        <img src='/images/IEEE.png' height={70} className="logo-dark-mode" alt="" />
                    </Link> */}
        </div>
      </header>
    </>
  );
}
