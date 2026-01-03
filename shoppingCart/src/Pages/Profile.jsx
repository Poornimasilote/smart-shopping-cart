
import { useContext } from "react";
import { UserContext } from "../Context/UserContext";

const Profile = () => {
  const { user, setUser } = useContext(UserContext);

  return (
    <>
      <input
        value={user.username}
        onChange={e =>
          setUser({ ...user, username: e.target.value })
        }
      />
      <input
        value={user.email}
        onChange={e =>
          setUser({ ...user, email: e.target.value })
        }
      />
    </>
  );
};

export default Profile;
