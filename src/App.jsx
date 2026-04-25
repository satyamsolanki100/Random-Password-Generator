import { useState, useCallback, useRef } from "react";
import "./App.css";

function App() {
  const [length, setLength] = useState(8);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(false);
  const [password, setPassword] = useState("");

  const passwordRef = useRef(null);

  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJK LMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

    if (numberAllowed) str += "0123456789";
    if (charAllowed) str += "!@#$%^&*()_+-={}[]|:;'<>,.?/";

    for (let i = 0; i < length; i++) {
      const index = Math.floor(Math.random() * str.length);
      pass += str.charAt(index);
    }

    setPassword(pass);
  }, [length, numberAllowed, charAllowed]);

  const copyPasswordToClipboard = useCallback(() => {
    passwordRef.current.select();
    passwordRef.current.setSelectionRange(0, 999);
    navigator.clipboard.writeText(password);
  }, [password]);

  return (
    <div className="container">
      <h1>Password Generator</h1>

      <div className="password-row">
        <input
          type="text"
          value={password}
          readOnly
          ref={passwordRef}
          className="password-input"
        />

        <button className="copy-btn" onClick={copyPasswordToClipboard}>
          Copy
        </button>
      </div>
      {/* <hr></hr> */}
      <br></br>

      <button className="regen-btn" onClick={passwordGenerator}>
        Regenerate Password
      </button>

      <div className="range-box">
        <input
          type="range"
          min="6"
          max="20"
          value={length}
          onChange={(e) => setLength(e.target.value)}
        />
        <label> Length: {length}</label>
      </div>

      <div className="options">
        <div>
          <input
            type="checkbox"
            checked={numberAllowed}
            onChange={() => setNumberAllowed((prev) => !prev)}
          />
          <label> Numbers</label>
        </div>

        <div>
          <input
            type="checkbox"
            checked={charAllowed}
            onChange={() => setCharAllowed((prev) => !prev)}
          />
          <label> Characters</label>
        </div>
      </div>
    </div>
  );
}

export default App;
