import { useEffect, useState } from "react";
import axios from "axios";

function Profile() {

  const [user, setUser] = useState(null);
  const [editMode, setEditMode] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  // Fetch user data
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
        setName(res.data.name);
        setEmail(res.data.email);

      } catch (error) {
        console.log(error);
      }

    };

    fetchProfile();

  }, []);

  // Update user
  const handleUpdate = async () => {

    try {

      const token = localStorage.getItem("token");

      const res = await axios.put(
        "http://localhost:5000/api/auth/profile",
        { name, email },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      alert("Profile Updated");
      setEditMode(false);

    } catch (error) {
      alert("Update Failed");
    }

  };

  return (

    <div style={{ padding: "20px" }}>

      <h2>Profile</h2>

      {user && (

        <div>

          <input
            value={name}
            disabled={!editMode}
            onChange={(e) => setName(e.target.value)}
          />

          <br /><br />

          <input
            value={email}
            disabled={!editMode}
            onChange={(e) => setEmail(e.target.value)}
          />

          <br /><br />

          {editMode ? (
            <button onClick={handleUpdate}>Save</button>
          ) : (
            <button onClick={() => setEditMode(true)}>Edit</button>
          )}

        </div>

      )}

    </div>

  );
}

export default Profile;