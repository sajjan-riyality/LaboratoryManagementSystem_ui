const PATIENTS_KEY = "lab_patients";
const TESTS_KEY = "lab_tests";

export const getPatients = () => {
  const patients = localStorage.getItem(PATIENTS_KEY);
  return patients ? JSON.parse(patients) : [];
};

export const addPatient = (patient) => {
  const patients = getPatients();
  patients.push(patient);
  localStorage.setItem(PATIENTS_KEY, JSON.stringify(patients));
};

export const updatePatient = (id, updatedPatient) => {
  let patients = getPatients();
  patients = patients.map((p) => (p.id === id ? updatedPatient : p));
  localStorage.setItem(PATIENTS_KEY, JSON.stringify(patients));
};

export const deletePatient = (id) => {
  let patients = getPatients();
  patients = patients.filter((p) => p.id !== id);
  localStorage.setItem(PATIENTS_KEY, JSON.stringify(patients));
};

export const getTests = () => {
  const tests = localStorage.getItem(TESTS_KEY);
  return tests ? JSON.parse(tests) : [];
};

export const addTest = (test) => {
  const tests = getTests();
  tests.push(test);
  localStorage.setItem(TESTS_KEY, JSON.stringify(tests));
};

export const updateTest = (id, updatedTest) => {
  let tests = getTests();
  tests = tests.map((t) => (t.id === id ? updatedTest : t));
  localStorage.setItem(TESTS_KEY, JSON.stringify(tests));
};

export const deleteTest = (id) => {
  let tests = getTests();
  tests = tests.filter((t) => t.id !== id);
  localStorage.setItem(TESTS_KEY, JSON.stringify(tests));
};
