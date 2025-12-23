"use client";

import { useState } from "react";

export default function VenueTabs() {
  const [activeTab, setActiveTab] = useState("vij");

  const maps = {
    kkd: "https://www.google.com/maps/embed?pb=!1m28!1m12!1m3!1d122069.76845081772!2d82.08730222597383!3d17.039346439526252!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m13!3e6!4m5!1s0x3a38296d9710284b%3A0xe59da1ee91f1cc11!2sKakinada%20railway%20station%2C%20Vidyanagar%201%2C%20Krishna%20Nagar%2C%20Ramanayapeta%2C%20Kakinada%2C%20Andhra%20Pradesh!3m2!1d16.989064799999998!2d82.2474648!4m5!1s0x3a378165aaaaaaab%3A0x481e8b12b4b80715!2sAditya%20Engineering%20College%2C%20Surampalem%2C%20Andhra%20Pradesh!3m2!1d17.0894972!2d82.06679489999999!5e0!3m2!1sen!2sin!4v1641895561522!5m2!1sen!2sin",
    rjy: "https://www.google.com/maps/embed?pb=!1m28!1m12!1m3!1d122090.01529171712!2d81.85173054711375!3d17.008311484119684!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m13!3e6!4m5!1s0x3a37a3821daafba5%3A0x3c48b522693d14dd!2sRajahmundry%20Railway%20station%2C%20Navabharat%20Nagar%2C%20Rajahmundry%2C%20Andhra%20Pradesh!3m2!1d16.984578!2d81.7842842!4m5!1s0x3a378165aaaaaaab%3A0x481e8b12b4b80715!2sAditya%20Engineering%20College%2C%20Surampalem%2C%20Andhra%20Pradesh!3m2!1d17.0894972!2d82.06679489999999!5e0!3m2!1sen!2sin!4v1641996624016!5m2!1sen!2sin",
    rjy_air:
      "https://www.google.com/maps/embed?pb=!1m28!1m12!1m3!1d122035.0398947627!2d81.87317064784693!3d17.09245205814248!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m13!3e6!4m5!1s0x3a37a08914d4902d%3A0xdf8f6073967b5c93!2sRajahmundry%20Airport%2C%20Madhurapudi%2C%20Andhra%20Pradesh%20533103!3m2!1d17.1072898!2d81.81777579999999!4m5!1s0x3a378165aaaaaaab%3A0x481e8b12b4b80715!2sAditya%20Engineering%20College%2C%20Surampalem%2C%20Andhra%20Pradesh!3m2!1d17.0894972!2d82.06679489999999!5e0!3m2!1sen!2sin!4v1641996518109!5m2!1sen!2sin",
    vij: "https://www.google.com/maps/embed?pb=!1m28!1m12!1m3!1d1515335.5077847824!2d81.74856836710646!3d16.550495209281603!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m13!3e6!4m5!1s0x3a35e2afebbdeff9%3A0x1bc844d2b2e24c5!2sVijayawada%20International%20Airport%2C%20National%20Highway%2016%2C%20Gannavaram%2C%20Andhra%20Pradesh!3m2!1d16.523837999999998!2d80.7914172!4m5!1s0x3a378165aaaaaaab%3A0x481e8b12b4b80715!2sAditya%20Engineering%20College%2C%20Surampalem%2C%20Andhra%20Pradesh!3m2!1d17.0894972!2d82.06679489999999!5e0!3m2!1sen!2sin!4v1641997769117!5m2!1sen!2sin",
  };

  return (
    <section className="venue-section bg-light">
      <div className="container tabs-container">
        <div className="single-well text-center" style={{ fontSize: "14px" }}>
          <br />
          <b className="aditya_eng ln_hgt" style={{ color: "#fd6607" }}>
            ADITYA UNIVERSITY, Surampalem | Venue
          </b>
          <br />
          <p>
            Aditya Nagar, ADB Road, Surampalem, Kakinada District, Andhra
            Pradesh, INDIA. Pin: 533437
          </p>
        </div>

        <div className="tabs">
          <button
            className={activeTab === "kkd" ? "tab active" : "tab"}
            onClick={() => setActiveTab("kkd")}
          >
            From KKD Station 🚆
          </button>

          <button
            className={activeTab === "rjy" ? "tab active" : "tab"}
            onClick={() => setActiveTab("rjy")}
          >
            From RJY Station 🚆
          </button>

          <button
            className={activeTab === "rjy_air" ? "tab active" : "tab"}
            onClick={() => setActiveTab("rjy_air")}
          >
            From RJY Airport ✈️
          </button>

          <button
            className={activeTab === "vij" ? "tab active" : "tab"}
            onClick={() => setActiveTab("vij")}
          >
            From VJW Airport ✈️
          </button>
        </div>

        <div
          className="map-box"
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            margin: "10px",
          }}
        >
          {/* <iframe
            src="https://maps.app.goo.gl/NMsGMJuJxSnqpukNA"
            title="Google Map"
            width="100%"
            height="360"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
          /> */}
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7632.465411649683!2d82.03566312789917!3d16.963100066789593!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a37854c7bd66571%3A0xab6c1a3cb80683f0!2sBikkavolu%20Church%20of%20Christ!5e0!3m2!1sen!2sin!4v1766418986598!5m2!1sen!2sin"
            width="600"
            height="450"
            style={{ border: 0 }}
            allowfullscreen=""
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </section>
  );
}
