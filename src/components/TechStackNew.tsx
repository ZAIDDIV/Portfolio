import { useEffect, useRef } from "react";
import "./styles/TechStackNew.css";

interface TechItem {
  name: string;
  icon: string;
  url: string;
}

const techStack: TechItem[][] = [
  [
    { name: "HTML", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/html5/html5-original.svg", url: "https://developer.mozilla.org/docs/Web/HTML" },
    { name: "CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/css3/css3-original.svg", url: "https://developer.mozilla.org/docs/Web/CSS" },
    { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/javascript/javascript-original.svg", url: "https://developer.mozilla.org/docs/Web/JavaScript" },
    { name: "Bootstrap", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/bootstrap/bootstrap-original.svg", url: "https://getbootstrap.com" },
    { name: "jQuery", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/jquery/jquery-original.svg", url: "https://jquery.com" },
  ],
  [
    { name: "PHP", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/php/php-original.svg", url: "https://php.net" },
    { name: "MySQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/mysql/mysql-original.svg", url: "https://mysql.com" },
    { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/python/python-original.svg", url: "https://python.org" },
  ],
  [
    { name: "Higgsfield", icon: "", url: "https://higgsfield.ai" },
    { name: "Gemini", icon: "https://cdn.simpleicons.org/googlegemini/white", url: "https://gemini.google.com" },
    { name: "Claude", icon: "https://cdn.simpleicons.org/claude/white", url: "https://claude.ai" },
    { name: "Manus", icon: "", url: "https://manus.im" },
  ],
  [
    { name: "GPT", icon: "https://cdn.simpleicons.org/openai/white", url: "https://chatgpt.com" },
    { name: "Ollama", icon: "https://cdn.simpleicons.org/ollama/white", url: "https://ollama.com" },
    { name: "GitHub", icon: "https://cdn.simpleicons.org/github/white", url: "https://github.com" },
    { name: "Git", icon: "https://cdn.simpleicons.org/git/white", url: "https://git-scm.com" },
  ],
];

const TechStackNew = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  // Only download/play the background video once the section is near the
  // viewport, so visitors who never scroll here don't pay for it.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (!("IntersectionObserver" in window)) {
      video.play().catch(() => {});
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { rootMargin: "300px 0px" }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="techstack-new">
      {/* Video Background */}
      <div className="techstack-video-container">
        <video
          ref={videoRef}
          preload="none"
          loop
          muted
          playsInline
          className="techstack-video"
        >
          <source src="video/video.webm" type="video/webm" />
        </video>
        {/* Dark Overlay */}
        <div className="techstack-overlay"></div>
      </div>

      {/* Content */}
      <div className="techstack-content">
        <h2>Tech Stack</h2>
        
        <div className="techstack-pyramid">
          {techStack.map((row, rowIndex) => (
            <div key={rowIndex} className="techstack-row">
              {row.map((tech, techIndex) => (
                <a
                  key={techIndex}
                  href={tech.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="techstack-item"
                  title={tech.name}
                  data-cursor="disable"
                >
                  {tech.icon ? (
                    <img src={tech.icon} alt={tech.name} loading="lazy" decoding="async" />
                  ) : (
                    <b className="techstack-letter">{tech.name[0]}</b>
                  )}
                  <span>{tech.name}</span>
                </a>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TechStackNew;
