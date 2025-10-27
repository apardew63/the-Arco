import AboutSlider from "./ui/AboutSlider";
import about1 from "../assets/aboutbg.png";

const About = () => (
  <section className="relative py-20 text-center overflow-hidden">
    <h2 className="text-[36px] sm:text-[48px] md:text-[60px] lg:text-[72px] libre-caslon-display-regular font-light mb-4 bg-gradient-to-r from-[#996B55] via-[#E5AB8E] to-[#996B55] bg-clip-text text-transparent animate__animated animate__fadeInUp">
      A new home that will<br></br> change your world
    </h2>

    <p className="text-white max-w-xl mx-auto mb-8 outfit text-sm sm:text-base fade-in-delay-1">
      The palm is a place where quality meets innovation. And you are at the
      center of the action
    </p>

    <div className="flex flex-wrap justify-center gap-2 sm:gap-4 mb-12 fade-in-delay-2">
  {[
    "Smart living",
    "Premium materials",
    "Quiet location",
    "No compromises",
  ].map((label, index) => (
    <button
      key={index}
      className="
        relative
        bg-gradient-to-r from-[#996B55] via-[#E5AB8E] to-[#996B55]
        border border-[#996B55]
        text-[#2F1F1A] font-medium
        px-8 py-3 rounded-full
        shadow-md transition-all duration-300
        flex items-center justify-center gap-2
        hover:text-[#E5AB8E]
        hover:bg-none hover:bg-transparent
        hover:border-[#E5AB8E]
      "
    >
      {label}
    </button>
  ))}
</div>


    <div
      className="relative w-full max-w-8xl mx-auto rounded-2xl"
      style={{
        backgroundImage: `url(${about1})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: 'no-repeat'
      }}
    >
      <div className="absolute inset-0 bg-black/30" />
      <div className="relative z-10 max-w-6xl">
        <AboutSlider />
      </div>
    </div>
  </section>
);

export default About;
