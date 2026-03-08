import React from 'react';
import { FaTag, FaCog, FaPaintBrush, FaDesktop, FaFileAlt, FaLifeRing } from 'react-icons/fa';

const Features = () => {

  const featureData = [
    { icon: <FaTag />, title: "Showcase Your App", desc: "Showcase your app in style with this professional looking template." },
    { icon: <FaCog />, title: "Easy to Customize", desc: "Easily customize the text and replace the images to suit your own app." },
    { icon: <FaPaintBrush />, title: "Unlimited Colors", desc: "Easily change the colors in CSS that can go well with your branding." },
    { icon: <FaDesktop />, title: "Responsive, HTML5, CSS3", desc: "Our template is 100% responsive and built with modern standards." },
    { icon: <FaFileAlt />, title: "Designed to Convert", desc: "Designed to engage your user and increase your conversion." },
    { icon: <FaLifeRing />, title: "With no Boundaries", desc: "Use Bootstrap and PaperKit to add additional components." },
  ];

  return (
    <section className="features-grid">
      {featureData.map((item, index) => (
        <div className="feature-box" key={index}>
          <div className="icon-style">{item.icon}</div>
          <div className="text-content">
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </div>
        </div>
      ))}
    </section>
  );
};

export default Features;