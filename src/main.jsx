import { StrictMode, useState } from "react";
import { createRoot } from "react-dom/client";
import "./theme/responsive.css";
import App from "./App.jsx";
import PasswordGate from "./components/PasswordGate.jsx";

const KEY = "p071_auth";

function Root() {
  const [authed, setAuthed] = useState(() => { try { return sessionStorage.getItem(KEY) === "1"; } catch { return false; } });
  const [gate, setGate] = useState(!authed);
  const onAuth = () => { try { sessionStorage.setItem(KEY, "1"); } catch { /* private mode */ } setAuthed(true); };
  return (
    <>
      {authed && <App />}
      {gate && <PasswordGate onAuth={onAuth} onDone={() => setGate(false)} />}
    </>
  );
}

createRoot(document.getElementById("root")).render(<StrictMode><Root /></StrictMode>);
