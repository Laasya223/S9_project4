import { Link, useLocation } from "react-router-dom";

function Home() {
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
            This is the Home Page 🚀
          </h1>

          <p style={styles.text}>
            Welcome to the Home section of the website.
          </p>

          <div style={styles.badge}>
            I belong to <span style={styles.highlight}>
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
    marginBottom: "15px",
  },

  text: {
    fontSize: "18px",
    color: "#f1f1f1",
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

export default Home;
