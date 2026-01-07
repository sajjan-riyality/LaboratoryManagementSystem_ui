import Navbar from "../components/Navbar";

function Reports() {
  return (
    <>

      <div className="container-fluid ">
        <div className="dashboard-header mb-4 px-3">
          <h1>Reports</h1>
          <p className="text-secondary">View and manage patient reports</p>
        </div>

        <div className="card shadow-sm px-3">
          <div className="card-body">
            <h4 className="mb-3">Recent Reports</h4>
            <div className="table-responsive">
              <table className="table table-hover">
                <thead className="table-light">
                  <tr>
                    <th>Patient Name</th>
                    <th>Test</th>
                    <th>Status</th>
                    <th>Date</th>
                    <th>Download</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Rahul Sharma</td>
                    <td>Blood Test</td>
                    <td className="text-success">Completed</td>
                    <td>Today</td>
                    <td><button className="btn btn-sm btn-primary">PDF</button></td>
                  </tr>
                  <tr>
                    <td>Anita Verma</td>
                    <td>X-Ray</td>
                    <td className="text-warning">Pending</td>
                    <td>Today</td>
                    <td><button className="btn btn-sm btn-secondary">PDF</button></td>
                  </tr>
                  <tr>
                    <td>Mohit Singh</td>
                    <td>Urine Test</td>
                    <td className="text-primary">Processing</td>
                    <td>Yesterday</td>
                    <td><button className="btn btn-sm btn-secondary">PDF</button></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Reports;
