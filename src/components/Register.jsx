import { useState } from "react";
import formData from "../data/register.json";
import "./register.css";
import { Link } from "react-router-dom";

function Register() {
  const [data, setData] = useState({});

  function handleChange(e) {
    setData({ ...data, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    console.log("Register Data:", data);
  }

  return (
    <div className="register-container">
      <h2>Register Here</h2>

      <form onSubmit={handleSubmit}>
        {formData.map((field, index) => (
          <div className="input-box" key={index}>
            <label>{field.label}</label>

            {field.type !== "select" ? (
              <input
                type={field.type}
                name={field.name}
                onChange={handleChange}
              />
            ) : (
              <select name={field.name} onChange={handleChange}>
                <option value="">Select</option>
                {field.options.map((op, i) => (
                  <option key={i} value={op}>
                    {op}
                  </option>
                ))}
              </select>
            )}
          </div>
        ))}

        <Link to="/landing">
          {" "}
          <button className="register-btn">Register</button>
        </Link>
      </form>
    </div>
  );
}

export default Register;
