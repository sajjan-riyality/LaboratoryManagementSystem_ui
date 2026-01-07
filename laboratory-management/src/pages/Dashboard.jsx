
import Card from "../components/Card";

const stats = [
  { title: "Total Patients", value: "1,245", trend: "+12 today", type: "success" },
  { title: "Tests Conducted", value: "3,560", trend: "+45 today", type: "success" },
  { title: "Pending Reports", value: "18", trend: "Needs attention", type: "danger" },
  { title: "Completed Reports", value: "342", trend: "Today", type: "success" },
];

const recentTests = [
  { name: "Rahul Sharma", test: "Blood Test", status: "Completed", date: "Today", statusType: "success" },
  { name: "Anita Verma", test: "X-Ray", status: "Pending", date: "Today", statusType: "warning" },
  { name: "Mohit Singh", test: "Urine Test", status: "Processing", date: "Yesterday", statusType: "primary" },
];

function Dashboard() {
  return (
    <>

      <div className="container-fluid ">
        {/* Header */}
        {/* <header className="dashboard-header mb-4 px-3">
          <h1>Dashboard</h1>
          <p className="text-secondary">
            Welcome to the Laboratory Management System
          </p>
        </header> */}

        {/* Stats Cards */}
        <div className="row g-3 mb-4 mt-2 px-3">
          {stats.map((stat, index) => (
            <div key={index} className="col-lg-3 col-md-6 col-sm-12">
              <Card>
                <div className="text-center">
                  <h5>{stat.title}</h5>
                  <h2 className={`text-${stat.type}`}>{stat.value}</h2>
                  <span className={`text-${stat.type}`}>{stat.trend}</span>
                </div>
              </Card>
            </div>
          ))}
        </div>

        {/* Recent Test Activity Table */}
        <Card className="px-3">
          <div className="card-body">
            <h4 className="mb-3">Recent Test Activity</h4>
            <div className="table-responsive">
              <table className="table table-hover">
                <thead className="table-light">
                  <tr>  
                    <th>Patient Name</th>
                    <th>Test</th>
                    <th>Status</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {recentTests.map((test, index) => (
                    <tr key={index}>
                      <td>{test.name}</td>
                      <td>{test.test}</td>
                      <td className={`text-${test.statusType}`}>{test.status}</td>
                      <td>{test.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Card>
      </div>
    </>
  );
}

export default Dashboard;
