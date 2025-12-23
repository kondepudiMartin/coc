import React from "react";

export default function About() {
  return (
    <div className="container mt-100 mt-60">
      <div className="row align-items-center">
        <div className="col-lg-7 col-md-6 mt-4 pt-2 mt-sm-0 pt-sm-0">
          <div className="section-title me-lg-5">
            <h1 className="title fw-semibold mb-3 text-primary">About Us</h1>
            <p style={{ textAlign: "justify" }}>
              <b>Aditya University</b> is a State Private University formed
              under the Andhra Pradesh Private Universities Act, 2016.
            </p>
          </div>
        </div>

        <div className="col-lg-5 col-md-6">
          {/* <Image
            src="/images/aboutaditya.060da51267a14f39b38a.webp"
            width={0}
            height={0}
            sizes="100vw"
            style={{ width: "100%", height: "auto" }}
            className="img-fluid rounded shadow"
            alt=""
          /> */}
        </div>
      </div>
    </div>
  );
}
