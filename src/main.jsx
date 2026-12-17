
import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { supabase } from "./src/supabase";
import "./style.css";

function App() {
  const [mode, setMode] = useState("home");
  const [session, setSession] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("info");

  const notify = (text, type = "info") => {
    setMessage(text);
    setMessageType(type);
  };

  useEffect(() => {
    if (!supabase) {
      setAuthLoading(false);
      notify("Supabase is not configured. Please check src/supabase.js.", "error");
      return;
    }

    let mounted = true;

    const {
      data: { subscription }
    } = supabase.auth.onAuthStateChange((_event, currentSession) => {
      if (mounted) {
        setSession(currentSession);
        setAuthLoading(false);
      }
    });

    supabase.auth.getSession().then(({ data, error }) => {
      if (!mounted) return;

      if (error) {
        notify(error.message, "error");
      }

      setSession(data?.session ?? null);
      setAuthLoading(false);
    }).catch(() => {
      if (mounted) {
        setAuthLoading(false);
        notify("Unable to check your login session.", "error");
      }
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  const openMode = (nextMode) => {
    setMessage("");
    setPassword("");
    setShowPassword(false);
    setMode(nextMode);
  };

  async function handleAuth(event) {
    event.preventDefault();
    setMessage("");

    if (!supabase) {
      notify("Supabase connection is missing.", "error");
      return;
    }

    const cleanEmail = email.trim().toLowerCase();

    if (!cleanEmail || !password) {
      notify("Please enter your email and password.", "error");
      return;
    }

    if (password.length < 8) {
      notify("Use a password with at least 8 characters.", "error");
      return;
    }

    setLoading(true);

    try {
      if (mode === "register") {
        const { data, error } = await supabase.auth.signUp({
          email: cleanEmail,
          password,
          options: {
            data: {
              platform: "ALPHA TRADE EA"
            }
          }
        });

        if (error) throw error;

        if (data.session) {
          notify("Your account has been created successfully.", "success");
        } else {
          notify(
            "Registration received! Please check your email to confirm your account.",
            "success"
          );
        }
      } else if (mode === "login") {
        const { error } = await supabase.auth.signInWithPassword({
          email: cleanEmail,
          password
        });

        if (error) throw error;

        notify("Login successful.", "success");
      }
    } catch (error) {
      notify(error.message || "Authentication failed.", "error");
    } finally {
      setLoading(false);
    }
  }

  async function handlePasswordReset() {
    const cleanEmail = email.trim().toLowerCase();

    if (!supabase) {
      notify("Supabase connection is missing.", "error");
      return;
    }

    if (!cleanEmail) {
      notify("Enter your email address first.", "error");
      return;
    }

    setLoading(true);

    try {
      const { error } = await supabase.auth.resetPasswordForEmail(
        cleanEmail,
        {
          redirectTo: window.location.origin
        }
      );

      if (error) throw error;

      notify("If your account exists, a password reset email will be sent.", "success");
    } catch (error) {
      notify(error.message || "Could not request a password reset.", "error");
    } finally {
      setLoading(false);
    }
  }

  async function handleLogout() {
    if (!supabase) return;

    setLoading(true);

    try {
      const { error } = await supabase.auth.signOut();

      if (error) throw error;

      setSession(null);
      setMode("home");
      notify("You have safely logged out.", "success");
    } catch (error) {
      notify(error.message || "Logout failed.", "error");
    } finally {
      setLoading(false);
    }
  }

  const styles = {
    page: {
      minHeight: "100vh",
      background: "#070b13",
      color: "#f4f7fb",
      fontFamily: "Arial, sans-serif"
    },
    header: {
      padding: "20px 7%",
      background: "#101827",
      borderBottom: "1px solid #24344b",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      flexWrap: "wrap",
      gap: "15px"
    },
    logo: {
      fontSize: "25px",
      fontWeight: "900",
      letterSpacing: "1px",
      margin: 0
    },
    green: {
      color: "#20d5a0"
    },
    container: {
      width: "min(1000px, 90%)",
      margin: "auto",
      padding: "45px 0"
    },
    panel: {
      background: "linear-gradient(140deg,#172b45,#101c30)",
      border: "1px solid #29425e",
      borderRadius: "20px",
      padding: "clamp(22px,5vw,42px)",
      marginBottom: "30px",
      boxShadow: "0 15px 45px rgba(0,0,0,.2)"
    },
    heading: {
      fontSize: "clamp(32px,6vw,55px)",
      lineHeight: 1.2,
      margin: "18px 0"
    },
    button: {
      background: "#20d5a0",
      color: "#06131b",
      border: "none",
      borderRadius: "9px",
      padding: "15px 22px",
      fontSize: "15px",
      fontWeight: "bold",
      cursor: "pointer",
      marginTop: "14px"
    },
    secondaryButton: {
      background: "#263b55",
      color: "#ffffff",
      border: "1px solid #40536b",
      borderRadius: "9px",
      padding: "13px 20px",
      fontSize: "14px",
      fontWeight: "bold",
      cursor: "pointer",
      marginTop: "12px"
    },
    card: {
      background: "#111c2c",
      border: "1px solid #263a52",
      borderRadius: "14px",
      padding: "23px",
      marginBottom: "16px"
    },
    input: {
      width: "100%",
      boxSizing: "border-box",
      padding: "15px",
      marginTop: "9px",
      marginBottom: "18px",
      background: "#081321",
      color: "#ffffff",
      border: "1px solid #344b63",
      borderRadius: "9px",
      fontSize: "16px",
      outline: "none"
    },
    muted: {
      color: "#a9b8ca",
      lineHeight: 1.7
    },
    message: {
      padding: "13px",
      borderRadius: "9px",
      marginTop: "18px",
      overflowWrap: "anywhere",
      background: messageType === "error" ? "#47232b" : "#123c35",
      color: messageType === "error" ? "#ffb5bd" : "#8df2ce"
    },
    footer: {
      textAlign: "center",
      padding: "30px 15px",
      color: "#8999ad",
      borderTop: "1px solid #1c2a3c"
    }
  };

  if (authLoading) {
    return (
      <div style={{
        ...styles.page,
        display: "grid",
        placeItems: "center",
        textAlign: "center"
      }}>
        <div>
          <h2 style={styles.logo}>
            ALPHA TRADE <span style={styles.green}>EA</span>
          </h2>
          <p style={styles.muted}>SECURELY LOADING YOUR PORTAL...</p>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <div>
          <h2 style={styles.logo}>
            ALPHA TRADE <span style={styles.green}>EA</span>
          </h2>
          <small style={{ color: "#9cacc0", letterSpacing: "2px" }}>
            EXPERT ADVISOR HOSTING
          </small>
        </div>

        {!session && mode === "home" && (
          <button
            style={styles.secondaryButton}
            onClick={() => openMode("login")}
          >
            CLIENT LOGIN
          </button>
        )}

        {session && (
          <button
            style={styles.secondaryButton}
            onClick={handleLogout}
            disabled={loading}
          >
            {loading ? "PLEASE WAIT..." : "LOG OUT"}
          </button>
        )}
      </header>

      <main style={styles.container}>
        {session ? (
          <>
            <section style={styles.panel}>
              <p style={styles.green}>SECURE CLIENT AREA</p>
              <h1 style={styles.heading}>Welcome to your portal.</h1>
              <p style={styles.muted}>
                Your ALPHA TRADE EA account is connected.
              </p>
              <p style={{ overflowWrap: "anywhere" }}>
                <strong>Account:</strong> {session.user.email}
              </p>
            </section>

            <h2>My Trading Dashboard</h2>

            <div style={styles.card}>
              <h3>Expert Advisors</h3>
              <p style={styles.muted}>
                Your EA management area. Upload and management features
                will be connected in the next development stage.
              </p>
              <span style={styles.green}>COMING SOON</span>
            </div>

            <div style={styles.card}>
              <h3>MT4 Hosting</h3>
              <p style={styles.muted}>
                Manage your MetaTrader 4 hosting connections.
              </p>
              <span style={styles.green}>NOT CONNECTED</span>
            </div>

            <div style={styles.card}>
              <h3>MT5 Hosting</h3>
              <p style={styles.muted}>
                Manage your MetaTrader 5 hosting connections.
              </p>
              <span style={styles.green}>NOT CONNECTED</span>
            </div>

            <div style={styles.card}>
              <h3>Account Security</h3>
              <p style={styles.muted}>
                You are signed in using Supabase authentication.
                Database access must also be protected with RLS policies.
              </p>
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

              <p style={{ ...styles.muted, fontSize: "18px" }}>
                Manage, organize and monitor your MT4 and MT5
                Expert Advisors from one secure portal.
              </p>

              <button
                style={styles.button}
                onClick={() => openMode("register")}
              >
                GET STARTED →
              </button>

              <p style={styles.muted}>
                Already have an account?{" "}
                <button
                  onClick={() => openMode("login")}
                  style={{
                    background: "transparent",
                    color: "#20d5a0",
                    border: "none",
                    cursor: "pointer",
                    fontWeight: "bold"
                  }}
                >
                  Login here
                </button>
              </p>
            </section>

            <h2>Platform Features</h2>

            <div style={styles.card}>
              <h3>MT4 / MT5 Hosting</h3>
              <p style={styles.muted}>
                Central management for your Expert Advisors.
              </p>
            </div>

            <div style={styles.card}>
              <h3>EA Management</h3>
              <p style={styles.muted}>
                Organize your trading robot accounts and files.
              </p>
            </div>

            <div style={styles.card}>
              <h3>Secure Client Portal</h3>
              <p style={styles.muted}>
                Personal accounts with authenticated access.
              </p>
            </div>

            <div style={styles.card}>
              <h3>Hosting Plans</h3>
              <p style={styles.muted}>
                Flexible hosting options for your trading setup.
              </p>
            </div>
          </>
        ) : (
          <section style={styles.panel}>
            <p style={styles.green}>ALPHA TRADE EA</p>

            <h1 style={styles.heading}>
              {mode === "register" ? "Create Your Account" : "Welcome Back"}
            </h1>

            <p style={styles.muted}>
              {mode === "register"
                ? "Register for your secure trading portal."
                : "Login to access your trading dashboard."}
            </p>

            <form onSubmit={handleAuth}>
              <label htmlFor="email">Email Address</label>

              <input
                id="email"
                style={styles.input}
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                autoComplete="email"
                required
              />

              <label htmlFor="password">Password</label>

              <div style={{ position: "relative" }}>
                <input
                  id="password"
                  style={{ ...styles.input, paddingRight: "85px" }}
                  type={showPassword ? "text" : "password"}
                  placeholder="At least 8 characters"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  autoComplete={
                    mode === "register" ? "new-password" : "current-password"
                  }
                  minLength={8}
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{
                    position: "absolute",
                    right: "10px",
                    top: "19px",
                    background: "transparent",
                    border: "none",
                    color: "#20d5a0",
                    cursor: "pointer"
                  }}
                >
                  {showPassword ? "HIDE" : "SHOW"}
                </button>
              </div>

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
                  : "SECURE LOGIN"}
              </button>
            </form>

            {mode === "login" && (
              <button
                onClick={handlePasswordReset}
                disabled={loading}
                style={{
                  background: "transparent",
                  color: "#20d5a0",
                  border: "none",
                  padding: "12px 0",
                  cursor: "pointer"
                }}
              >
                Forgot password?
              </button>
            )}

            {message && (
              <div role="status" aria-live="polite" style={styles.message}>
                {message}
              </div>
            )}

            <p style={styles.muted}>
              {mode === "register"
                ? "Already registered?"
                : "New to ALPHA TRADE EA?"}
            </p>

            <button
              style={styles.secondaryButton}
              onClick={() =>
                openMode(mode === "register" ? "login" : "register")
              }
            >
              {mode === "register" ? "GO TO LOGIN" : "CREATE ACCOUNT"}
            </button>

            <div>
              <button
                onClick={() => openMode("home")}
                style={{
                  background: "transparent",
                  color: "#a9b8ca",
                  border: "none",
                  padding: "18px 0",
                  cursor: "pointer"
                }}
              >
                ← Back to Home
              </button>
            </div>
          </section>
        )}
      </main>

      <footer style={styles.footer}>
        <strong>ALPHA TRADE EA © 2026</strong>
        <p>MT4 AND MT5 EXPERT ADVISOR HOSTING PLATFORM</p>
        <small>Secure access • Client management • EA hosting</small>
      </footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
