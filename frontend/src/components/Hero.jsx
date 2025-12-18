import { useState, useEffect } from "react";
import { assets } from "../assets/assets_frontend/assets";
// সরাসরি ইমেজ ইমপোর্ট করা সবথেকে ভালো প্র্যাকটিস
import add1 from "../assets/assets_frontend/add1.png";
import add2 from "../assets/assets_frontend/add2.png";

const Hero = () => {
  const [currentImage, setCurrentImage] = useState(0);
  const heroImages = [add1, add2];

  // ৩ সেকেন্ড পর পর ইমেজ পরিবর্তনের লজিক
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev === 0 ? 1 : 0));
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex flex-col md:flex-row flex-wrap bg-primary rounded-lg px-6 md:px-10 lg:px-20 overflow-hidden">
      
      {/* ---------- Left Side ---------- */}
      <div className="md:w-1/2 flex flex-col items-start justify-center gap-4 py-10 m-auto md:py-[10vw] md:mb-[-30px]">
        <p className="text-3xl md:text-4xl lg:text-5xl text-white font-semibold leading-tight">
          Book Appointment <br /> With Trusted Doctors
        </p>
        <div className="flex flex-col md:flex-row items-center gap-3 text-white text-sm font-light">
          <img className="w-28" src={assets.group_profiles} alt="Profiles" />
          <p>
            Simply browse through our extensive list of trusted doctors,
            <br className="hidden sm:block" /> schedule your appointment
            hassle-free.
          </p>
        </div>
        <a
          href="#speciality"
          className="group flex items-center gap-2 bg-white px-8 py-3 rounded-full text-gray-600 text-sm m-auto md:m-0 hover:scale-105 transition-all duration-300 shadow-md"
        >
          Book Appointment
          <img
            className="w-3 transition-transform duration-300 group-hover:translate-x-2"
            src={assets.arrow_icon}
            alt="Arrow"
          />
        </a>
      </div>

      {/* ---------- Right Side (Animated Slider) ---------- */}
      <div className="md:w-1/2 relative h-[300px] md:h-[450px] flex items-end overflow-hidden">
        {heroImages.map((img, index) => (
          <img
            key={index}
            className={`w-full absolute bottom-0 h-auto rounded-lg transition-all duration-1000 ease-in-out transform ${
              index === currentImage 
                ? "opacity-100 translate-x-0" 
                : "opacity-0 translate-x-10"
            }`}
            src={img}
            alt={`Doctor Add ${index}`}
          />
        ))}
      </div>
    </div>
  );
};

export default Hero;