
import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { supabase } from "./src/supabase";
import "./style.css";

function App() {
  const [mode, setMode] = useState("home");
  const [session, setSession] = useState(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!supabase) return;

    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
    });

    const { data } = supabase.auth.onAuthStateChange(
      (_event, currentSession) => {
        setSession(currentSession);
      }
    );

    return () => data.subscription.unsubscribe();
  }, []);

  async function handleAuth(event) {
    event.preventDefault();
    setMessage("");

    if (!supabase) {
      setMessage("Supabase connection is missing. Check your environment variables.");
      return;
    }

    if (password.length < 6) {
      setMessage("Password must contain at least 6 characters.");
      return;
    }

    setLoading(true);

    try {
      if (mode === "register") {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              platform: "ALPHA TRADE EA",
              account_type: "user"
            }
          }
        });

        if (error) throw error;

        if (data.session) {
          setMessage("Registration successful!");
        } else {
          setMessage("Registration successful. Check your email to confirm your account.");
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password
        });

        if (error) throw error;

        setMessage("Login successful!");
      }
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleLogout() {
    if (!supabase) return;

    const { error } = await supabase.auth.signOut();

    if (error) {
      setMessage(error.message);
      return;
    }

    setSession(null);
    setMode("home");
    setMessage("You have logged out.");
  }

  const styles = {
    page: {
      minHeight: "100vh",
      background: "#080d19",
      color: "#ffffff",
      fontFamily: "Arial, sans-serif"
    },
    header: {
      padding: "25px 7%",
      background: "#121c2d",
      borderBottom: "1px solid #26354b"
    },
    logo: {
      fontSize: "27px",
      fontWeight: "bold",
      margin: 0
    },
    green: { color: "#20d5a0" },
    container: {
      maxWidth: "1000px",
      margin: "auto",
      padding: "45px 20px"
    },
    panel: {
      background: "linear-gradient(140deg,#172f4d,#102139)",
      border: "1px solid #29425e",
      borderRadius: "22px",
      padding: "35px",
      marginBottom: "30px"
    },
    heading: {
      fontSize: "clamp(32px,6vw,54px)",
      lineHeight: 1.25,
      margin: "20px 0"
    },
    button: {
      background: "#20d5a0",
      color: "#07131d",
      border: "none",
      borderRadius: "10px",
      padding: "15px 25px",
      fontSize: "16px",
      fontWeight: "bold",
      cursor: "pointer",
      marginTop: "15px"
    },
    card: {
      background: "#121e30",
      border: "1px solid #263a52",
      borderRadius: "14px",
      padding: "22px",
      marginBottom: "15px"
    },
    input: {
      width: "100%",
      boxSizing: "border-box",
      padding: "15px",
      marginTop: "9px",
      marginBottom: "18px",
      background: "#081321",
      color: "white",
      border: "1px solid #344b63",
      borderRadius: "9px",
      fontSize: "16px"
    }
  };

  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <h2 style={styles.logo}>
          ALPHA TRADE <span style={styles.green}>EA</span>
        </h2>
        <p style={{ color: "#a5b5ca", letterSpacing: "3px" }}>
          EXPERT ADVISOR HOSTING PLATFORM
        </p>
      </header>

      <main style={styles.container}>
        {session ? (
          <>
            <section style={styles.panel}>
              <p style={styles.green}>ACCOUNT ACTIVE</p>
              <h1 style={styles.heading}>
                Welcome to ALPHA TRADE EA
              </h1>
              <p>{session.user.email}</p>
              <p>Your account is successfully connected.</p>
              <button style={styles.button} onClick={handleLogout}>
                LOG OUT
              </button>
            </section>

            <h2>Hosting Dashboard</h2>

            <div style={styles.card}>
              <h3>My Expert Advisors</h3>
              <p>No Expert Advisors uploaded yet.</p>
              <p>EA hosting functionality is coming next.</p>
            </div>

            <div style={styles.card}>
              <h3>Hosting Status</h3>
              <p>MT4 / MT5 hosting is not connected yet.</p>
            </div>
          </>
        ) : mode === "home" ? (
          <>
            <section style={styles.panel}>
              <p style={styles.green}>
                WELCOME TO ALPHA TRADE EA
              </p>

              <h1 style={styles.heading}>
                Your Trading Robots.
                <br />
                Our Hosting Platform.
              </h1>

              <p style={{ color: "#b0bfd2", fontSize: "19px" }}>
                Manage and monitor your MT4 and MT5 Expert Advisors.
              </p>

              <button
                style={styles.button}
                onClick={() => {
                  setMessage("");
                  setMode("register");
                }}
              >
                GET STARTED
              </button>
            </section>

            <h2>Platform Features</h2>

            <div style={styles.card}>
              <h3>MT4 / MT5 Hosting</h3>
              <p>Central management for your Expert Advisors.</p>
            </div>

            <div style={styles.card}>
              <h3>EA Management</h3>
              <p>Upload and manage your trading robots.</p>
            </div>

            <div style={styles.card}>
              <h3>Hosting Plans</h3>
              <p>Free and premium hosting options.</p>
            </div>
          </>
        ) : (
          <section style={styles.panel}>
            <h1 style={styles.heading}>
              {mode === "register" ? "Create Your Account" : "Welcome Back"}
            </h1>

            <p style={{ color: "#b0bfd2" }}>
              {mode === "register"
                ? "Join ALPHA TRADE EA today."
                : "Log in to your hosting platform."}
            </p>

            <form onSubmit={handleAuth}>
              <label>Email Address</label>
              <input
                style={styles.input}
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <label>Password</label>
              <input
                style={styles.input}
                type="password"
                placeholder="Minimum 6 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
              />

              <button
                type="submit"
                style={{
                  ...styles.button,
                  width: "100%",
                  opacity: loading ? 0.6 : 1
                }}
                disabled={loading}
              >
                {loading
                  ? "PLEASE WAIT..."
                  : mode === "register"
                  ? "CREATE ACCOUNT"
                  : "LOGIN"}
              </button>
            </form>

            {message && (
              <p style={{ color: "#20d5a0", marginTop: "20px" }}>
                {message}
              </p>
            )}

            <p style={{ marginTop: "25px" }}>
              {mode === "register"
                ? "Already have an account?"
                : "Don't have an account?"}
            </p>

            <button
              style={{
                ...styles.button,
                background: "#263b55",
                color: "white"
              }}
              onClick={() => {
                setMessage("");
                setMode(mode === "register" ? "login" : "register");
              }}
            >
              {mode === "register" ? "LOGIN" : "REGISTER"}
            </button>

            <p>
              <button
                style={{
                  background: "transparent",
                  color: "#20d5a0",
                  border: "none",
                  padding: "15px 0",
                  cursor: "pointer"
                }}
                onClick={() => {
                  setMessage("");
                  setMode("home");
                }}
              >
                Back to Home
              </button>
            </p>
          </section>
        )}
      </main>

      <footer style={{
        textAlign: "center",
        padding: "30px",
        color: "#8999ad"
      }}>
        ALPHA TRADE EA © 2026
        <p>MT4 AND MT5 EXPERT ADVISOR HOSTING</p>
      </footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
