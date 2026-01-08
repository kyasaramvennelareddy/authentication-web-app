import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../App";
import styles from "./Login.module.css";

export default function Login() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const { setUsername: setUsernameContext } = useContext(AuthContext);


  const handleSubmit = (e) => {
    e.preventDefault();

    if (username === "" || password === "") {
      alert("Please enter username and password");
      return;
    }
    setUsernameContext(username);
    localStorage.setItem("username", username);
    navigate("/home");
  };

  return (
    <div className={styles.container}>
      <form className={styles.form} onSubmit={handleSubmit}>
        <h2 className={styles.title}>Login</h2>
        <div>
          <input className={styles.input} type="Text" placeholder="Username" value={username} onChange={(e)=>setUsername(e.target.value)}/>
          <input className={styles.input} type="password" placeholder="Password" value={password} onChange={(e)=>setPassword(e.target.value)} />
          <button className={styles.button} type="submit">Login</button>
        </div>
      </form>
    </div>
  );
}
