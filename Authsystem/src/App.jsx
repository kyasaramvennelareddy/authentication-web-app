import Login from "./pages/Login";
import Home from "./pages/Home";
import Profile from "./pages/Profile";
import { Route, Routes } from "react-router-dom";
import { createContext, useState } from "react";

export const AuthContext = createContext();

function App() {
  const [username, setUsername] = useState(
    localStorage.getItem("username") || ""
  );
  const isLoggedIn = username !== "";

  return (
    <div className="App">
      <AuthContext.Provider value={{ username, setUsername }}>
        <Routes>
          <Route path="/" element={<Login />} />

          <Route path="/home" element={isLoggedIn ? <Home /> : <Login />}>
            <Route index element={<h1 >welcome</h1>} />
            <Route path="profile" element={<Profile />} />
          </Route>
        </Routes>
      </AuthContext.Provider>
    </div>
  );
}

export default App;
