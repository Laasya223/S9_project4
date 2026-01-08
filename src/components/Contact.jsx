import { Link } from "react-router-dom";

function Contact() {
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

        {/* CONTACT CONTENT */}
        <div style={styles.main}>

          <h1 style={styles.heading}>📞 Contact Me</h1>
          <p style={styles.subtext}>Let’s connect & grow together</p>

          <div style={styles.card}>
            <img
              src="https://cdn-icons-png.flaticon.com/512/4140/4140048.png"
              alt="profile"
              style={styles.avatar}
            />

            <h2 style={styles.name}>Laasya</h2>
            <p style={styles.role}>Computer Science Student</p>

            <div style={styles.info}>🆔 2500032223</div>
            <div style={styles.info}>📧 laasya@example.com</div>
            <div style={styles.info}>📱 +91 9XXXXXXXXX</div>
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
    background: "linear-gradient(135deg, #8e2de2, #d946ef)",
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

  /* MAIN AREA */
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
    fontSize: "42px",
    color: "white",
  },

  subtext: {
    color: "#f1f1f1",
    marginBottom: "30px",
  },

  card: {
    background: "rgba(255,255,255,0.25)",
    padding: "30px",
    borderRadius: "20px",
    width: "320px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.3)",
  },

  avatar: {
    width: "100px",
    borderRadius: "50%",
    marginBottom: "15px",
  },

  name: {
    color: "#fff",
    marginBottom: "5px",
  },

  role: {
    color: "#f1f1f1",
    marginBottom: "20px",
  },

  info: {
    background: "rgba(255,255,255,0.35)",
    padding: "10px",
    borderRadius: "12px",
    marginBottom: "10px",
    color: "#fff",
    fontSize: "14px",
  },
};

export default Contact;
