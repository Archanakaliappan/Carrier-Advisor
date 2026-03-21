import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {

  const [user, setUser] = useState(null);

  useEffect(() => {

    const fetchProfile = async () => {

      try {

        const token = localStorage.getItem("token");

        const res = await axios.get(
          "http://localhost:5000/api/auth/profile",
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        setUser(res.data);

      } catch (error) {
        console.log("Error fetching profile", error);
      }

    };

    fetchProfile();

  }, []);

  return (

    <div style={{ padding: "20px" }}>

      <h2>Dashboard</h2>

      {user ? (
        <div>
          <h3>Welcome, {user.name} 👋</h3>
          <p>Email: {user.email}</p>
        </div>
      ) : (
        <p>Loading...</p>
      )}

    </div>

  );
}

export default Dashboard;