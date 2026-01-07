import { FaEdit, FaTrash } from "react-icons/fa";

function PatientTable({ patients, onEdit, onDelete }) {
  return (
    <div className="table-responsive shadow rounded bg-white p-2">
      <table className="table table-hover table-bordered align-middle text-center">
        <thead className="table-primary">
          <tr>
            <th scope="col" style={{ width: "30px" }}>#</th>
            <th scope="col">Name</th>
            <th scope="col" style={{ width: "50px" }}>Age</th>
            <th scope="col" style={{ width: "80px" }}>Gender</th>
            <th scope="col">Contact</th>
            <th scope="col">DOB</th>
            <th scope="col">Address</th>
            <th scope="col">Doctor</th>
            <th scope="col">Department</th>
            <th scope="col" style={{ width: "80px" }}>Priority</th>
            <th scope="col">Tests</th>
            <th scope="col">Sample Type</th>
            <th scope="col" >Payment</th>
            <th scope="col" style={{ width: "100px" }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {patients.length > 0 ? (
            patients.map((p, index) => (
              <tr key={p.id}>
                <th scope="row">{index + 1}</th>
                <td>{p.name}</td>
                <td>{p.age}</td>
                <td>{p.gender}</td>
                <td>{p.contact}</td>
                <td>{p.dob}</td>
                <td>{p.address}</td>
                <td>{p.doctor}</td>
                <td>{p.department}</td>
                <td>{p.priority}</td>
                <td>{p.tests}</td>
                <td>{p.sampleType}</td>
                <td>{p.paymentMethod}</td>
                <td className="d-flex flex-column align-items-center gap-1">
                  <button
                    className="btn btn-sm border border-black"
                    onClick={() => onEdit(p)}
                    title="Edit Patient"
                  >
                    <FaEdit />
                  </button>
                  <button
                    className="btn btn-sm border border-black "
                    onClick={() => onDelete(p.id)}
                    title="Delete Patient"
                  >
                    <FaTrash />
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="14" className="text-center text-muted py-4">
                No patients found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default PatientTable;
