import React from "react";
import { useForm } from "react-hook-form";
import { DevTool } from "@hookform/devtools";
const HookForm = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
    control,
  } = useForm();

  const handleFormSubmit = (data) => {
    console.log("UserData", data);
    reset();
  };

  return (
    <div className="form-container">
      <h1>Basics-Intermidate Hook Form</h1>
      <form onSubmit={handleSubmit(handleFormSubmit)}>
        <div className="input-container">
          <label htmlFor="name">Name</label>
          <input
            type="text"
            {...register("name", { required: "Name is required" })}
          />
          {errors.name && <p style={{ color: "red" }}>{errors.name.message}</p>}
        </div>
        <div className="input-container">
          <label htmlFor="age">Age</label>
          <input
            type="number"
            id="age"
            {...register("age", {
              required: "Age is required",
              min: { value: 1, message: "Min age is 1" },
              max: { value: 90, message: "Max age is 90" },
            })}
          />
          {errors.age && <p style={{ color: "red" }}>{errors.age.message}</p>}
        </div>
        <div className="input-container">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            {...register("email", {
              required: "email is required",
              pattern: {
                value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                message: "Invalid Email Pattern",
              },
            })}
          />
          {errors.email && (
            <p style={{ color: "red" }}>{errors.email.message}</p>
          )}
        </div>
        <div className="input-container">
          <label htmlFor="contact">Contact</label>
          <input
            type="text"
            id="contact"
            {...register("contact", {
              required: "contact is required",
              maxLength: { value: 10, message: "Max length is 10" },
            })}
          />
          {errors.contact && (
            <p style={{ color: "red" }}>{errors.contact.message}</p>
          )}
        </div>

        {/* Radio Buttons */}
        <div className="input-container">
          <label>Gender</label>
          <div className="radio-container">
            <label>
              <input
                type="radio"
                value="male"
                {...register("gender", { required: "Gender is Required" })}
              />
              Male
            </label>
            <label>
              <input
                type="radio"
                value="female"
                {...register("gender", { required: "Gender is Required" })}
              />
              FeMale
            </label>
          </div>
          {errors.gender && (
            <p style={{ color: "red" }}>{errors.gender.message}</p>
          )}
        </div>

        {/* Checkbox*/}
        <div className="input-container">
          <label>Skills</label>
          <div className="check-box-container">
            <label>
              <input
                type="checkbox"
                value="reactjs"
                {...register("skills", {
                  validate: (val) => {
                    return (
                      (val && val.length > 0) || "Select at least one Skill"
                    );
                  },
                })}
              />
              React JS
            </label>
            <label>
              <input
                type="checkbox"
                value="nodejs"
                {...register("skills", {
                  validate: (val) => {
                    return (
                      (val && val.length > 0) || "Select at least one Skill"
                    );
                  },
                })}
              />
              Node JS
            </label>
            <label>
              <input
                type="checkbox"
                value="vuejs"
                {...register("skills", {
                  validate: (val) => {
                    return (
                      (val && val.length > 0) || "Select at least one Skill"
                    );
                  },
                })}
              />
              Vue JS
            </label>
            <label>
              <input
                type="checkbox"
                value="nextjs"
                {...register("skills", {
                  validate: (val) => {
                    return (
                      (val && val.length > 0) || "Select at least one Skill"
                    );
                  },
                })}
              />
              Next JS
            </label>
            {errors.skills && (
              <p style={{ color: "red" }}>{errors.skills.message}</p>
            )}
          </div>
        </div>

        {/* Select-options */}
        <div className="input-container">
          <label>Country</label>
          <select
            {...register("country", {
              required: "Need to select atleast 1 Country",
            })}
          >
            <option value=""></option>
            <option value="india">India</option>
            <option value="usa">USA</option>
            <option value="canda">Canada</option>
            <option value="uk">UK</option>
            <option value="australia">Australia</option>
          </select>
          {errors.country && (
            <p style={{ color: "red" }}>{errors.country.message}</p>
          )}
        </div>

        <h2>Nested Form Feilds</h2>
        <div className="input-container">
          <label>Address Line 1</label>
          <input
            {...register("user.Address_Line_1", {
              required: "Address_Line_1 is Required",
            })}
          />
          {errors.user?.Address_Line_1 && (
            <p style={{ color: "red" }}>
              {errors.user?.Address_Line_1.message}
            </p>
          )}

          <label>Address Line 2</label>
          <input
            {...register("user.Address_Line_2", {
              required: "Address_Line_2 is Required",
            })}
          />
          {errors.user?.Address_Line_2 && (
            <p style={{ color: "red" }}>
              {errors.user?.Address_Line_2.message}
            </p>
          )}
        </div>
        <button type="submit">Submit</button>
      </form>
      <DevTool control={control} />
    </div>
  );
};

export default HookForm;
