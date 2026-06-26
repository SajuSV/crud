import react, { useState } from 'react'
import { v4 as uuid } from 'uuid';

import './App.css'

function App() {
  const [users, setUsers] = useState([]);
  const [userInfo, setUserInfo] = useState({
    id: uuid(),
    name: "",
    age: "",
    email: "",
    phone: "",
    image: null,
  });
  const [buttonState, setButtonState] = useState("add");
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;

    setUserInfo((currInfo) => {
      return {
        ...currInfo,
        [name]: value,
      };
    });

    // Clear the error for this field as soon as the user edits it
    setErrors((currErrors) => {
      if (!currErrors[name]) return currErrors;
      const updated = { ...currErrors };
      delete updated[name];
      return updated;
    });
  };

  const validate = (data) => {
    const newErrors = {};

    if (!data.name || !data.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (data.age === "" || data.age === null || data.age === undefined) {
      newErrors.age = "Age is required";
    } else if (isNaN(data.age) || Number(data.age) <= 0 || Number(data.age) > 120) {
      newErrors.age = "Enter a valid age";
    }

    if (!data.email || !data.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      newErrors.email = "Enter a valid email address";
    }

    if (!data.phone || !data.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^[0-9+\-\s()]{7,20}$/.test(data.phone.trim())) {
      newErrors.phone = "Enter a valid phone number";
    }

    return newErrors;
  };

  const addData = (e) => {
    e.preventDefault();

    const validationErrors = validate(userInfo);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setUsers((currUsers) => [...currUsers, userInfo]);

    setUserInfo({
      id: uuid(),
      name: "",
      age: "",
      email: "",
      phone: "",
      image: null,
    });
    setErrors({});
  };

  const deleteData = (id) => {
    setUsers((currUsers) => {
      return currUsers.filter((user) => {
        return user.id !== id;
      });
    });
  };

  const startEditing = (user) => {
    setUserInfo(user);
    setButtonState("edit");
    setErrors({});
  };

  const cancelEditing = () => {
    setUserInfo({
      id: uuid(),
      name: "",
      age: "",
      email: "",
      phone: "",
      image: null,
    });

    setButtonState("add");
    setErrors({});
  };

  const updateData = () => {
    const validationErrors = validate(userInfo);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setUsers((currUsers) => {
      return currUsers.map((user) => {
        if (user.id === userInfo.id) {
          return userInfo;
        }

        return user;
      });
    });

    cancelEditing();
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    setUserInfo((currInfo) => ({
      ...currInfo,
      image: file,
    }));

    e.target.value = "";
  };

  return (
    <div className='container py-4 py-md-5'>

      <h2 className="fw-bold mb-4 text-dark-emphasis">
        CRUD
      </h2>

      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body p-3 p-md-4">

          <h5 className="card-title fw-semibold mb-3">
            {buttonState === "add" ? "Add New User" : "Edit User"}
          </h5>

          <form action="" noValidate>
            <div className="row g-3">

              <div className="col-12 col-sm-6 col-lg-3">
                <label className="form-label small text-muted mb-1">Name</label>
                <input
                  className={`form-control ${errors.name ? "is-invalid" : ""}`}
                  type="text"
                  placeholder="Enter your name"
                  value={userInfo.name}
                  name="name"
                  onChange={handleChange}
                />
                {errors.name && (
                  <div className="invalid-feedback">{errors.name}</div>
                )}
              </div>

              <div className="col-12 col-sm-6 col-lg-3">
                <label className="form-label small text-muted mb-1">Age</label>
                <input
                  className={`form-control ${errors.age ? "is-invalid" : ""}`}
                  type="number"
                  placeholder="Enter your age"
                  value={userInfo.age}
                  name="age"
                  onChange={handleChange}
                />
                {errors.age && (
                  <div className="invalid-feedback">{errors.age}</div>
                )}
              </div>

              <div className="col-12 col-sm-6 col-lg-3">
                <label className="form-label small text-muted mb-1">Email</label>
                <input
                  className={`form-control ${errors.email ? "is-invalid" : ""}`}
                  type="email"
                  placeholder="Enter your email"
                  value={userInfo.email}
                  name="email"
                  onChange={handleChange}
                />
                {errors.email && (
                  <div className="invalid-feedback">{errors.email}</div>
                )}
              </div>

              <div className="col-12 col-sm-6 col-lg-3">
                <label className="form-label small text-muted mb-1">Phone</label>
                <input
                  className={`form-control ${errors.phone ? "is-invalid" : ""}`}
                  type="tel"
                  placeholder="Enter your phone number"
                  value={userInfo.phone}
                  name="phone"
                  onChange={handleChange}
                />
                {errors.phone && (
                  <div className="invalid-feedback">{errors.phone}</div>
                )}
              </div>

              <div className="col-12 col-md-8">

                <div className="row align-items-end">

                  <div className="col-md-4">
                    <label className="form-label small text-muted me-3">Profile photo</label>
                    {userInfo.image && (
                      <img
                        src={URL.createObjectURL(userInfo.image)}
                        alt="Preview"
                        width="56"
                        height="56"
                        className="rounded avatar-preview flex-shrink-0"
                      />
                    )}
                  </div>
                  <div className="col-md-8 pt-4">
                    <input
                      className="form-control"
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                    />
                  </div>

                </div>
              </div>

              <div className="col-12 col-md-4 d-flex align-items-end">
                {buttonState === "add" ? (
                  <div className="d-flex flex-column flex-sm-row gap-2 w-100">
                    <button
                      type="button"
                      className="btn btn-primary w-100"
                      onClick={addData}
                    >
                      Add
                    </button>
                    <button
                      type="button"
                      className="btn btn-outline-secondary flex-fill"
                      onClick={cancelEditing}
                    >
                      Cancel
                    </button>
                  </div>


                ) : (
                  <div className="d-flex flex-column flex-sm-row gap-2 w-100">
                    <button
                      type="button"
                      className="btn btn-success flex-fill"
                      onClick={updateData}
                    >
                      Update
                    </button>
                    <button
                      type="button"
                      className="btn btn-outline-secondary flex-fill"
                      onClick={cancelEditing}
                    >
                      Cancel
                    </button>
                  </div>
                )}
              </div>

            </div>
          </form>

        </div>
      </div>

      {users.length > 0 ? (
        <div className="card border-0 shadow-sm">
          <div className="card-header bg-white d-flex justify-content-between align-items-center py-3">
            <span className="fw-semibold">Users</span>
            <span className="badge text-bg-primary rounded-pill">{users.length}</span>
          </div>
          <div className="card-body p-0">
            <div className="table-responsive" id="proTeamScroll" tabIndex={2}>
              <table className="table table-hover align-middle mb-0">
                <thead className="table-light">
                  <tr>
                    <th className="text-muted small text-uppercase ps-3">SI No.</th>
                    <th className="text-muted small text-uppercase">Name</th>
                    <th className="text-muted small text-uppercase">Age</th>
                    <th className="text-muted small text-uppercase">Email</th>
                    <th className="text-muted small text-uppercase">Phone</th>
                    <th className="text-muted small text-uppercase pe-3">Action</th>
                  </tr>
                </thead>

                <tbody>
                  {users.map((user, index) => {
                    return (
                      <tr key={index}>
                        <td className="ps-3 text-muted">{index + 1}</td>
                        <td>
                          <div className="d-flex align-items-center gap-2">
                            {user.image && (
                              <img
                                src={URL.createObjectURL(user.image)}
                                alt="User"
                                width="40"
                                height="40"
                                className='rounded table-image flex-shrink-0'
                              />
                            )}
                            <span className="fw-medium">{user.name}</span>
                          </div>
                        </td>
                        <td>{user.age}</td>
                        <td className="text-break">{user.email}</td>
                        <td>{user.phone}</td>
                        <td className="pe-3">
                          <div className="d-flex gap-2 flex-wrap">
                            <button className='btn btn-sm btn-outline-warning' onClick={() => startEditing(user)}>Edit</button>
                            <button className='btn btn-sm btn-outline-danger' onClick={() => deleteData(user.id)}>Delete</button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : (
        <div className="empty-state text-center text-muted py-5 px-3">
          <p className="mb-0">No users added yet. Fill in the form above to add your first user.</p>
        </div>
      )}
    </div>
  );
}

export default App