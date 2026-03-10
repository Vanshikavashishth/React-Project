import React, { Component } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import "./App.css";

class App extends Component {
  constructor() {
    super();
    this.state = {
      submittedData: null
    };
  }

  render() {

    const initialValues = {
      name: "",
      email: "",
      qualification: ""
    };
    const validate = (values) => {
  let errors = {};

  // Name validation
  if (!values.name) {
    errors.name = "Name is required";
  } 
  else if (!/^[A-Za-z\s]+$/.test(values.name)) {
    errors.name = "Name should contain only letters";
  }

  // Email validation
  if (!values.email) {
    errors.email = "Email is required";
  } 
  else if (!/^[A-Za-z0-9._%+-]+@[A-Za-z]+\.[A-Za-z]{2,}$/.test(values.email)) {
    errors.email = "Enter a valid email address";
  }

  // Qualification validation
  if (!values.qualification) {
    errors.qualification = "Qualification is required";
  }

  return errors;
};
const onSubmit = (values) => {
      this.setState({ submittedData: values });
    };

    return (
  <div className="container">
    <h2>Student Registration Form</h2>

    <Formik
      initialValues={initialValues}
      validate={validate}
      onSubmit={onSubmit}
    >
      <Form>

        <div>
          <label>Name:</label>
          <Field type="text" name="name" />
          <ErrorMessage name="name" component="div" />
        </div>

        <div>
          <label>Email:</label>
          <Field type="email" name="email" />
          <ErrorMessage name="email" component="div" />
        </div>

          <div>
    <label>Qualification:</label>

    <Field as="select" name="qualification">
      <option value="">Select Qualification</option>
      <option value="BTech">BTech</option>
      <option value="BSc">BSc</option>
      <option value="MTech">MTech</option>
      <option value="PhD">PhD</option>
    </Field>

    <ErrorMessage name="qualification" component="div" />
  </div>

        <button type="submit">Submit</button>

      </Form>
    </Formik>

    {this.state.submittedData && (
      <div>
        <h3>Entered Data</h3>
        <p>Name: {this.state.submittedData.name}</p>
        <p>Email: {this.state.submittedData.email}</p>
        <p>Qualification: {this.state.submittedData.qualification}</p>
      </div>
    )}

  </div>
);
  }

}

export default App;