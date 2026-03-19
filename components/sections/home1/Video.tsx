"use client";
import { useState } from "react";

export default function Video() {
  const [isOpen, setOpen] = useState(false);

  return (
    <>
      {/*Video One Start*/}
      <section className="video-one">
        <div
          className="video-one__bg"
          style={{
            backgroundImage: "url(assets/images/backgrounds/video-one-bg.jpg)",
          }}
        />
        <div
          className="video-one__bg-2"
          style={{
            backgroundImage:
              "url(assets/images/backgrounds/video-one-bg-2.jpg)",
          }}
        ></div>
        <div
          className="video-one__bg-3"
          style={{
            backgroundImage:
              "url(assets/images/backgrounds/video-one-bg-3.png)",
          }}
        ></div>
        <div
          className="video-one__bg-4"
          style={{
            backgroundImage:
              "url(assets/images/backgrounds/video-one-bg-4.png)",
          }}
        ></div>
        <div className="container">
          <div className="video-one__inner">
            {isOpen ? (
              <div style={{ position: "relative", paddingBottom: "56.25%", height: 0 }}>
                <video
                  src="assets/videos/kinda.mp4"
                  controls
                  autoPlay
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                  }}
                />
              </div>
            ) : (
              <div className="video-one__video-link" onClick={() => setOpen(true)} style={{ cursor: "pointer" }}>
                <div className="video-one__video-icon">
                  <span className="fa fa-play" />
                  <i className="ripple" />
                </div>
              </div>
            )}
            <h3 className="video-one__title">
              ¿Qué es Kinda?
              <br /> Descubre cómo transformamos la atención en salud
            </h3>
          </div>
        </div>
      </section>
      {/*Video One End*/}
    </>
  );
}
