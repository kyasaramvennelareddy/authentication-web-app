import { Link, useNavigate } from "react-router-dom";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };
  return (
    <nav className={styles.navbar}>
      <div className={styles.links}>
        <Link className={styles.link} to="/home">
          Home
        </Link>
        <Link className={styles.link} to="/home/profile">
          Profile
        </Link>
      </div>
      <div className={styles.logout}>
        <button className={styles.button} onClick={handleLogout}>
          Logout
        </button>
      </div>
    </nav>
  );
}
