import { useState } from "react";
import "./MultiStepForm.css";

const EMPTY_STATE = {
  username: "",
  userpwd: "",
  useremail: "",
  age: "",
  consent: false,
};

const INIT_TOUCHED_STATE = {
  username: false,
  userpwd: false,
  useremail: false,
  age: false,
  consent: false,
};

const validate = (formData) => {
  const { username, userpwd, useremail, age, consent } = formData;
  const errors = {};

  if (username.length < 4) errors.username = "name should be min 4 characters";
  if (userpwd.length < 6) errors.userpwd = "pwd should be min 6 characters";
  if (!useremail.includes("@")) errors.useremail = "invalid email";
  if (age < 0 || age > 110) errors.age = "invalid age";
  if (!consent) errors.consent = "please provide your consent";
  return errors;
};

export function MultiStepForm() {
  const [currPage, setCurrPage] = useState(1);
  const [formData, setFormdata] = useState(EMPTY_STATE);
  const [touched, setTouched] = useState(INIT_TOUCHED_STATE);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormdata((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!hasError) {
      console.log("form submitted", formData);
      setFormdata(EMPTY_STATE);
      setTouched(INIT_TOUCHED_STATE);
      setCurrPage(1);
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({
      ...prev,
      [name]: true,
    }));
  };

  const errors = validate(formData);
  const hasError = Object.keys(errors).length !== 0;

  return (
    <form className="my-form" onSubmit={handleSubmit}>
      {/* First page - name, pwd */}
      {currPage === 1 && (
        <div className="page">
          <div className="form-field">
            <label>Username: </label>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {touched.username && errors.username && <p>{errors.username}</p>}
          </div>
          <div className="form-field">
            <label>Password: </label>
            <input
              type="password"
              name="userpwd"
              value={formData.userpwd}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {touched.userpwd && errors.userpwd && <p>{errors.userpwd}</p>}
          </div>
          <div className="page-btns">
            <button
              type="button"
              onClick={() => setCurrPage((page) => page + 1)}
              disabled={Boolean(errors.username || errors.userpwd)}
            >
              Next
            </button>
          </div>
        </div>
      )}

      {/* 2nd page - email, age */}
      {currPage === 2 && (
        <div className="page">
          <div className="form-field">
            <label>Email: </label>
            <input
              type="email"
              name="useremail"
              value={formData.useremail}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {touched.useremail && errors.useremail && <p>{errors.useremail}</p>}
          </div>
          <div className="form-field">
            <label>Age: </label>
            <input
              type="number"
              name="age"
              value={formData.age}
              onChange={handleChange}
            />
            {touched.age && errors.age && <p>{errors.age}</p>}
          </div>
          <div className="page-btns">
            <button
              type="button"
              onClick={() => setCurrPage((page) => page - 1)}
            >
              Prev
            </button>
            <button
              type="button"
              onClick={() => setCurrPage((page) => page + 1)}
              disabled={Boolean(errors.useremail || errors.age)}
            >
              Next
            </button>
          </div>
        </div>
      )}

      {/* 3rd page - consent */}
      {currPage === 3 && (
        <div className="page">
          <div className="form-field">
            <label>Do you consent? </label>
            <input
              type="checkbox"
              name="consent"
              checked={formData.consent}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {touched.consent && errors.consent && <p>{errors.consent}</p>}
          </div>
          <div className="page-btns">
            <button
              type="button"
              onClick={() => setCurrPage((page) => page - 1)}
            >
              Prev
            </button>
            <button disabled={hasError} type="submit">
              Submit
            </button>
          </div>
        </div>
      )}
    </form>
  );
}
