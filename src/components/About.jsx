import { Link, useLocation } from "react-router-dom";

function About() {
  const location = useLocation();

  return (
    <>
      {/* GLOBAL RESET */}
      <style>
        {`
          * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
          }

          html, body, #root {
            width: 100%;
            height: 100%;
          }
        `}
      </style>

      <div style={styles.bg}>

        {/* NAVBAR */}
        <nav style={styles.nav}>
          <Link style={styles.link} to="/">Main</Link>
          <Link style={styles.link} to="/home">Home</Link>
          <Link style={styles.link} to="/about">About</Link>
          <Link style={styles.link} to="/contact">Contact</Link>
        </nav>

        {/* MAIN CONTENT */}
        <div style={styles.main}>
          <h1 style={styles.heading}>
            📘 About Me
          </h1>

          <p style={styles.text}>
            This is the About page 😄 <br />
            I am passionate about technology, learning new skills, and building
            creative web projects using modern web technologies.
          </p>

          <div style={styles.badge}>
            🎓 Department :
            <span style={styles.highlight}>
              {" "}
              {location.state?.course || "CSE"}
            </span>
          </div>
        </div>

      </div>
    </>
  );
}

/* INTERNAL CSS */
const styles = {
  bg: {
    minHeight: "100vh",
    width: "100vw",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    fontFamily: "Poppins, Arial",
  },

  nav: {
    height: "70px",
    width: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "30px",
    background: "rgba(255,255,255,0.2)",
    backdropFilter: "blur(10px)",
  },

  link: {
    color: "white",
    textDecoration: "none",
    fontSize: "16px",
    fontWeight: "500",
  },

  main: {
    minHeight: "calc(100vh - 70px)",
    width: "100%",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    textAlign: "center",
    padding: "20px",
  },

  heading: {
    fontSize: "48px",
    color: "white",
    marginBottom: "20px",
  },

  text: {
    maxWidth: "700px",
    fontSize: "18px",
    color: "#f1f1f1",
    lineHeight: "1.6",
    marginBottom: "30px",
  },

  badge: {
    background: "rgba(255,255,255,0.25)",
    padding: "12px 28px",
    borderRadius: "25px",
    color: "white",
    fontSize: "16px",
  },

  highlight: {
    color: "#FFD700",
    fontWeight: "bold",
  },
};

export default About;
