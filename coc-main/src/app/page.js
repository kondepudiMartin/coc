import React from "react";
import Link from "next/link";
import Image from "next/image";
import NavbarTwo from "./components/navbar/navbarTwo";
import FooterFour from "./components/footer/footerFour";
import ScrollTop from "./components/scrollTop";
import VenueTabs from "./VenueTabs";
import BackgroundCarousel from "./components/BackgroundCarousel";
import { FiArrowRight, AiOutlineCheckCircle } from "./assets/icons/vander";
import { featureData } from "./data/marketing";
import {
  cryptoPricing,
  cryptoPricing1,
  manuData,
  manuData1,
  manuData2,
  manuData3,
  manuData4,
  manuData5,
  manuData6,
  manuData7,
  manuData8,
  manuData9,
} from "./data/data";
import About from "./About";

export default function IndexFinance() {
  return (
    <>
      <NavbarTwo
        navClass="defaultscroll sticky tagline-height"
        manuClass="navigation-menu nav-right nav-light"
      />

      <div className="bg-home zoom-image d-flex align-items-center">
        <img src="/images/bg/band.jpg" alt="Background" className="bg-image" />
        {/* <BackgroundCarousel /> */}
      </div>

      <div>
        <About />
      </div>

      {/* <section id="call-for-papers" className="section pt-5 pb-5 bg-light">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-12">
              <div className="section-title mb-4 pb-2 text-center">
                <h3 className="title mb-3 mt-2 text-primary">
                  Call For Papers
                </h3>
                <p
                  className="para-desc mx-auto mb-o"
                  style={{ textAlign: "justify" }}
                >
                  Papers will be published with All the accepted & presented
                  papers will be available in the Scopus Indexed book series
                  published by Nova Science Publisher titled “1st International
                  Conference on Forensic Science, Cyber Security & Digital
                  Forensics (IC-FSCSDF 2026)” (Approval Pending).
                </p>
                <br />
                <div style={{ marginBottom: "10px" }}>
                  <img
                    src="/images/scopusLogo.jpg"
                    style={{ width: "150px", height: "80px" }}
                  />
                  <img
                    src="/images/novaLogo.jpg"
                    style={{ width: "150px", height: "80px" }}
                  />
                </div>
                <h5>CMT ACKNOWLEDGEMENT:</h5>
                <p
                  className="para-desc mx-auto mb-o"
                  style={{ textAlign: "justify" }}
                >
                  The Microsoft CMT service was used for managing the
                  peer-reviewing process for this conference. This service was
                  provided for free by Microsoft and they bore all expenses,
                  including cost for Azure cloud services as well as for
                  Software Development and Support.
                </p>

               
              </div>
            </div>
          </div>

          <div className="row justify-content-center">
            <div className="col-lg-10">
              <div className="row">
                {featureData.map((item, index) => {
                  let Icon = item.icon;
                  return (
                    <div className="col-md-6 mt-4 pt-2" key={index}>
                      <div
                        className="shadow border-0 rounded p-4"
                        style={{ height: "100%" }}
                      >
                        <div className="features feature-primary rounded px-4 py-5 bg-white d-flex align-items-center flex-column text-md-start text-center">
                          <div className="fea-icon rounded-circle bg-soft mb-md-0 mb-3">
                            <Icon className="icon" />
                          </div>

                          <div className="content flex-1 ms-md-3 ms-0">
                            <Link
                              href="/page-single-service"
                              className="title h5 text-dark"
                            >
                              {item.title}
                            </Link>
                            <p className="text-muted mt-2 mb-0">{item.desc}</p>
                          </div>
                        </div>
                      
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section> */}

      {/* <div id="submission-publication" className="container mt-100 mt-60">
        <div className="row align-items-center">
          <div className="col-lg-5 col-md-6">
            <Image
              src="/images/86579149_qw6-300.webp"
              width={0}
              height={0}
              sizes="100vw"
              style={{ width: "100%", height: "auto" }}
              className="img-fluid"
              alt=""
            />
          </div>

          <div className="col-lg-7 col-md-6 mt-4 pt-2 mt-sm-0 pt-sm-0">
            <div className="section-title ms-lg-5">
              <h1 className="title fw-semibold mb-3 text-primary">
                Submission & Publications of paper
              </h1>
              <div className="qr-wrapper">
                <p style={{ textAlign: "justify" }} className="qr-wrapper">
                  <b>IC-FSCSDF-2026</b> invites high quality unpublished
                  research papers with significant scientific contribution.
                </p>
                <div className="qr-box">
                  <img src="" alt="Submit QR" className="qr-placeholder" />
                  <h5 style={{ color: "#ff7627" }}>Scan to Submit</h5>
                </div>
              </div>

              <ul className="list-unstyled text-muted mb-0"></ul>
            </div>
          </div>
        </div>
      </div> */}

      {/* <section id="registration-fee" className="section bg-light mb-0 pb-5">
        <div className="container">
          <div className="row align-items-end mb-4 pb-2">
            <div className="col-md-8">
              <div className="section-title">
                <h4 className="title mb-3 text-primary">Registration Fees</h4>
                <p className="text-muted para-desc mb-0">
                  Early bird registration before: 04-01-2026
                </p>
              </div>
            </div>
          </div>

          <div className="row justify-content-center">
            <div className="col-12 mt-4 pt-2">
              <div className="table-responsive bg-white shadow rounded">
                <table className="table mb-0 table-center">
                  <thead>
                    <tr>
                      <th
                        scope="col"
                        className="fw-semibold border-bottom p-3"
                        style={{ width: "150px" }}
                      >
                        S.No
                      </th>
                      <th
                        scope="col"
                        className="fw-semibold border-bottom p-3"
                        style={{ minWidth: "250px" }}
                      >
                        Category
                      </th>
                      <th
                        scope="col"
                        className="fw-semibold border-bottom p-3"
                        style={{ width: "150px" }}
                      >
                        Regular
                      </th>
                      <th
                        scope="col"
                        className="fw-semibold border-bottom p-3"
                        style={{ width: "150px" }}
                      >
                        Late
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {cryptoPricing.map((item, index) => {
                      return (
                        <tr key={index}>
                          <td className="p-3">{item.price}</td>
                          <th className="p-3">
                            <div className="align-items-center">
                              <p className="mb-0 d-inline fw-normal h6">
                                {item.title1}
                              </p>
                            </div>
                          </th>
                          <td className="p-3">{item.change1}</td>
                          <td className="p-3">{item.change2}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section> */}

      {/* <section id="registration-dates" className="section pt-5 bg-light">
        <div className="container">
          <div className="row align-items-end mb-4 pb-2">
            <div className="col-md-8">
              <div className="section-title">
                <h4 className="title mb-3 text-primary">Registration Dates</h4>
                <p className="text-muted para-desc mb-0">
                  Early bird registration before: 01-03-2026
                </p>
              </div>
            </div>
          </div>

          <div className="row g-4 align-items-stretch">
            <div className="col-12 col-xl-8 d-flex">
              <div className="table-responsive bg-white shadow rounded w-100 h-100">
                <table className="table table-center mb-0 h-100">
                  <thead>
                    <tr>
                      <th className="fw-semibold border-bottom p-3">S.No</th>
                      <th className="fw-semibold border-bottom p-3">
                        Category
                      </th>
                      <th className="fw-semibold border-bottom p-3">
                        Early Bird
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {cryptoPricing1.map((item, index) => (
                      <tr key={index}>
                        <td className="p-3">{item.price}</td>
                        <td className="p-3 fw-normal h6 mb-0">{item.title1}</td>
                        <td className="p-3">{item.change1}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="col-12 col-md-6 col-xl-4 d-flex">
              <div className="bg-white rounded shadow text-center w-100 h-100 d-flex flex-column justify-content-center p-4">
                <h5 className="" style={{ color: "#ff7627" }}>
                  Scan to Register
                </h5>
                <img
                  src="/images/qr/register.png"
                  alt="Website QR"
                  className="img-fluid"
                  style={{ maxHeight: "300px" }}
                />
              </div>
            </div>
          </div>
        </div>
      </section> */}

      <section id="Committee" className="section pt-5 pb-5 bg-white">
        <div className="container mt-5">
          <div className="row align-items-end pb-1">
            <div className="col-md-8">
              <div className="section-title">
                <h4 className="title mb-3 text-primary">Chief Patrons (s)</h4>
              </div>
            </div>
          </div>

          <div id="grid" className="row justify-content-around">
            {manuData.map((item, index) => {
              return (
                <div className="col-lg-6 col-md-6 picture-item" key={index}>
                  <div className="portfolio portfolio-primary d-flex align-items-center p-2 pt-3 pb-3">
                    <Image
                      src={item.image}
                      width={80}
                      height={80}
                      className="img-fluid shadow rounded-pill avatar avatar-md-md shadow-md"
                      alt="img"
                    />
                    <div className="flex-1 ms-4">
                      <div className="d-flex flex-wrap justify-content-between border-bottom pb-2">
                        <Link
                          href="#"
                          className="text-dark title h6 mb-0 fw-semibold"
                        >
                          {item.title}
                        </Link>
                        <span className="float-end">{item.amount}</span>
                      </div>
                      <p className="text-muted mb-0 mt-2">{item.desc}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <VenueTabs />
      {/* <Places /> */}

      <section
        id="contact-us"
        className="bg-cta"
        style={{
          backgroundImage: "url('/images/bg/2.jpeg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="container">
          <div className="row justify-content-end">
            <div className="col-lg-5 col-md-6">
              <div className="card section-title px-4 py-5 shadow rounded  border-0 ms-lg-5">
                <h6 className="mt-2 mb-3" style={{ lineHeight: "2.5" }}>
                  Email:{" "}
                  <span className="text-info">
                    icfscsdf2026@adityauniversity.in
                  </span>{" "}
                  <br />
                  Ph: +91 89782 96668 <br />
                  Ph: +91 90305 00961 <br />
                  Website:{" "}
                  <Link
                    href="https://adityauniversity.in/"
                    target="_blank"
                    className="text-primary"
                  >
                    https://adityauniversity.in/
                  </Link>{" "}
                  <br />
                  Address:
                </h6>
                <p className="text-muted para-desc mx-auto mb-0">
                  Aditya Nagar, ADB Road, Surampalem, <br /> Pin: 533437
                  Kakinada District,
                  <br />
                  Andhra Pradesh, India
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FooterFour />
      <ScrollTop />
    </>
  );
}
