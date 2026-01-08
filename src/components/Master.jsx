import { Link, useLocation } from "react-router-dom";

function Master() {
  const location = useLocation();

  return (
    <>
      {/* GLOBAL CSS RESET (IMPORTANT) */}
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
          <Link
            style={styles.link}
            to="/about"
            state={{ course: "CSE" }}
          >
            About
          </Link>
          <Link style={styles.link} to="/contact">Contact</Link>
        </nav>

        {/* MAIN CONTENT */}
        <div style={styles.main}>
          <h1 style={styles.heading}>🌟 Welcome to the Main Page</h1>

          <p style={styles.text}>
            This is the main page, you know!!!! 😄  
            <br />
            Here you can navigate to different sections of the website.
          </p>

          <div style={styles.courseBox}>
            🎓 Department :
            <span style={styles.course}>
              {location.state?.course || " CSE"}
            </span>
          </div>
        </div>

      </div>
    </>
  );
}

const styles = {
  /* FULL SCREEN BACKGROUND */
  bg: {
    minHeight: "100vh",
    width: "100vw",
    background: "linear-gradient(135deg, #43cea2, #185a9d)",
    fontFamily: "Poppins, Arial",
  },

  /* NAVBAR */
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

  /* MAIN CENTER AREA */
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
    fontSize: "44px",
    color: "white",
    marginBottom: "15px",
  },

  text: {
    maxWidth: "650px",
    fontSize: "18px",
    color: "#f1f1f1",
    lineHeight: "1.6",
    marginBottom: "30px",
  },

  courseBox: {
    background: "rgba(255,255,255,0.25)",
    padding: "14px 32px",
    borderRadius: "30px",
    fontSize: "18px",
    color: "#fff",
    boxShadow: "0 10px 25px rgba(0,0,0,0.25)",
  },

  course: {
    fontWeight: "bold",
    color: "#ffeb3b",
    marginLeft: "6px",
  },
};

export default Master;
