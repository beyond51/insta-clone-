import { useState } from "react";
import axios from "axios";
const App = () => {
  const [userdata, setuserdata] = useState({});
  const handlechange = (e) => {
    let { name, value } = e.target;
    setuserdata({ ...userdata, [name]: value });
  };
  const submitFn = async (e) => {
    e.preventDefault();
    let res = await axios.post("http://localhost:3000/register", userdata);
    console.log(res);
  };
  return (
    <div>
      <form onSubmit={submitFn} action="/register" method="post">
        <input
          onChange={handlechange}
          type="text"
          placeholder="name"
          name="name"
        />
        <input
          onChange={handlechange}
          type="text"
          placeholder="email"
          name="email"
        />
        <input
          onChange={handlechange}
          type="text"
          placeholder="password"
          name="password"
        />
        <input
          onChange={handlechange}
          type="text"
          placeholder="mobile"
          name="mobile"
        />
        <button>submit</button>
      </form>
    </div>
  );
};

export default App;
