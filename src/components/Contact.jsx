import React from "react";

const Contact = () => {
  return (
    <>
      <section className="mapbox" data-mapbox>
        <figure>
          <iframe
            title="Location map"
            src="https://www.google.com/maps?q=Sacramento%2C%20CA&z=12&output=embed"
            width="100%"
            height="360"
            loading="lazy"
            style={{ border: 0 }}
            allowFullScreen
          ></iframe>
        </figure>
      </section>
    </>
  );
};

export default Contact;
