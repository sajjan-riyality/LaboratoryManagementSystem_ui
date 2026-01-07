import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import "../styles/PatientForm.css"; // your CSS

// Validation schema
const PatientSchema = Yup.object().shape({
  name: Yup.string().required("Patient Name is required"),
  age: Yup.number()
    .typeError("Age must be a number")
    .required("Age is required")
    .positive("Age must be positive")
    .integer("Age must be an integer"),
  gender: Yup.string().required("Gender is required"),
  contact: Yup.string()
    .required("Contact Number is required")
    .matches(/^[0-9]+$/, "Contact must be numbers only")
    .min(7, "Contact number too short")
    .max(10, "Contact number must be 10 digits"),
  dob: Yup.date().required("Date of Birth is required"),
  address: Yup.string().required("Address is required"),
  doctor: Yup.string().required("Referring Doctor is required"),
  department: Yup.string().required("Department is required"),
  priority: Yup.string().required("Priority is required"),
  tests: Yup.string().required("Test Type is required"),
  sampleType: Yup.string().required("Sample Type is required"),
  paymentMethod: Yup.string().required("Payment Method is required"),
});

function PatientForm({ onSubmit, patient = null }) {
  const initialValues = patient || {
    name: "",
    age: "",
    gender: "",
    contact: "",
    dob: "",
    address: "",
    doctor: "",
    department: "",
    priority: "Routine",
    tests: "",
    sampleType: "",
    notes: "",
    paymentMethod: "Cash",
  };

  return (
    <div className="patient-form-container">
      <h2 className="form-title">{patient ? "Edit Patient" : "Add Patient"}</h2>

      <Formik
        initialValues={initialValues}
        enableReinitialize={true}
        validationSchema={PatientSchema}
        onSubmit={(values, { resetForm }) => {
          onSubmit(values);
          if (!patient) resetForm();
        }}
      >
        {({ errors, touched }) => (
          <Form className="patient-form">
            {/* Patient Name */}
            <div className="form-group">
              <Field
                type="text"
                name="name"
                placeholder="Patient Name"
                className={`form-input ${
                  errors.name && touched.name ? "input-error" : ""
                }`}
              />
              <ErrorMessage
                name="name"
                component="div"
                className="error-message"
              />
            </div>

            {/* Age */}
            <div className="form-group">
              <Field
                type="number"
                name="age"
                placeholder="Age"
                className={`form-input ${
                  errors.age && touched.age ? "input-error" : ""
                }`}
              />
              <ErrorMessage
                name="age"
                component="div"
                className="error-message"
              />
            </div>

            {/* Gender */}
            <div className="form-group">
              <Field
                as="select"
                name="gender"
                className={`form-input ${
                  errors.gender && touched.gender ? "input-error" : ""
                }`}
              >
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </Field>
              <ErrorMessage
                name="gender"
                component="div"
                className="error-message"
              />
            </div>

            {/* Contact */}
            <div className="form-group">
              <Field
                type="text"
                name="contact"
                placeholder="Contact Number"
                maxLength={10}
                className={`form-input ${
                  errors.contact && touched.contact ? "input-error" : ""
                }`}
              />
              <ErrorMessage
                name="contact"
                component="div"
                className="error-message"
              />
            </div>

            {/* Date of Birth */}
            <div className="form-group">
              <Field
                type="date"
                name="dob"
                className={`form-input ${
                  errors.dob && touched.dob ? "input-error" : ""
                }`}
              />
              <ErrorMessage
                name="dob"
                component="div"
                className="error-message"
              />
            </div>

            {/* Address */}
            <div className="form-group">
              <Field
                as="textarea"
                name="address"
                placeholder="Address"
                className={`form-input ${
                  errors.address && touched.address ? "input-error" : ""
                }`}
              />
              <ErrorMessage
                name="address"
                component="div"
                className="error-message"
              />
            </div>

            {/* Referring Doctor */}
            <div className="form-group">
              <Field
                type="text"
                name="doctor"
                placeholder="Referring Doctor"
                className={`form-input ${
                  errors.doctor && touched.doctor ? "input-error" : ""
                }`}
              />
              <ErrorMessage
                name="doctor"
                component="div"
                className="error-message"
              />
            </div>

            {/* Department */}
            <div className="form-group">
              <Field
                as="select"
                name="department"
                className={`form-input ${
                  errors.department && touched.department ? "input-error" : ""
                }`}
              >
                <option value="">Select Department</option>
                <option value="Pathology">Pathology</option>
                <option value="Radiology">Radiology</option>
                <option value="Microbiology">Microbiology</option>
              </Field>
              <ErrorMessage
                name="department"
                component="div"
                className="error-message"
              />
            </div>

            {/* Priority */}
            <div className="form-group">
              <Field
                as="select"
                name="priority"
                className={`form-input ${
                  errors.priority && touched.priority ? "input-error" : ""
                }`}
              >
                <option value="Routine">Routine</option>
                <option value="Urgent">Urgent</option>
              </Field>
              <ErrorMessage
                name="priority"
                component="div"
                className="error-message"
              />
            </div>

            {/* Test Type */}
            <div className="form-group">
              <Field
                type="text"
                name="tests"
                placeholder="Test Type (Blood, Urine, etc.)"
                className={`form-input ${
                  errors.tests && touched.tests ? "input-error" : ""
                }`}
              />
              <ErrorMessage
                name="tests"
                component="div"
                className="error-message"
              />
            </div>

            {/* Sample Type */}
            <div className="form-group">
              <Field
                type="text"
                name="sampleType"
                placeholder="Sample Type"
                className={`form-input ${
                  errors.sampleType && touched.sampleType ? "input-error" : ""
                }`}
              />
              <ErrorMessage
                name="sampleType"
                component="div"
                className="error-message"
              />
            </div>

            {/* Notes */}
            <div className="form-group">
              <Field
                as="textarea"
                name="notes"
                placeholder="Notes / Instructions"
                className="form-input"
              />
            </div>

            {/* Payment Method */}
            <div className="form-group">
              <Field
                as="select"
                name="paymentMethod"
                className={`form-input ${
                  errors.paymentMethod && touched.paymentMethod ? "input-error" : ""
                }`}
              >
                <option value="Cash">Cash</option>
                <option value="Card">Card</option>
                <option value="Insurance">Insurance</option>
              </Field>
              <ErrorMessage
                name="paymentMethod"
                component="div"
                className="error-message"
              />
            </div>

            {/* Submit Button */}
            <div className="form-group">
              <button type="submit" className="form-button">
                {patient ? "Update Patient" : "Add Patient"}
              </button>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
}

export default PatientForm;
