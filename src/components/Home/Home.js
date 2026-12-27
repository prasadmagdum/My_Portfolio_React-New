import React from "react";
import "./Home.scss";
import profile from "../../Static/Images/profile_prasad.jpg";

function Home() {
  return (
    <div className="page-container">
      <div className="profile-img">
        <img src={profile} alt="profile" />
      </div>

      <div className="profile-info">
        <h3>Hi, I’m Prasad Magdum</h3>
        <h4>AI & ML Engineer | Python Developer | Software Developer</h4>

        <p>
          I’m a Computer Science graduate specializing in AI and Machine Learning,
          with hands-on experience building REST APIs with Python and Django.
          I’m looking for an entry-level role in AI/ML, Python or software
          development.
        </p>

        <p>
          I also work with Generative AI tools, including LLMs, RAG and LangChain,
          and I’m comfortable with React.js and Core Java. Strong CS fundamentals
          and database knowledge help me contribute across backend and frontend.
        </p>

        <p>
          I enjoy solving problems through code, learning fast and shipping reliable software.
        </p>

        <p>
          Outside of coding, I enjoy watching cricket, sketching and traveling, all
          of which keep me creative. Rohit Sharma is my idol, and his calm mindset,
          leadership and dedication inspire me.
        </p>
      </div>
    </div>
  );
}

export default Home;
