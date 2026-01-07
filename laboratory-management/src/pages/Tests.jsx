import React from "react";
import Navbar from "../components/Navbar";

function Tests() {
  return (
    <>

      {/* Page Container */}
      <div className="container-fluid mt-4">
        {/* Header Section */}
        <div className="dashboard-header mb-4 px-3">
          <h1>Tests</h1>
          <p className="text-secondary">
            Browse all available laboratory tests and their details
          </p>
        </div>

        {/* Tests Grid */}
        <div className="row g-3 px-3">
          {/* Blood Test */}
          <div className="col-lg-4 col-md-6 col-sm-12">
            <div className="card shadow-sm text-center">
              <div className="card-body">
                <h5>Blood Test</h5>
                <p>Price: ₹500</p>
                <span className="text-success">Most Popular</span>
              </div>
            </div>
          </div>

          {/* X-Ray Test */}
          <div className="col-lg-4 col-md-6 col-sm-12">
            <div className="card shadow-sm text-center">
              <div className="card-body">
                <h5>X-Ray</h5>
                <p>Price: ₹800</p>
                <span className="text-primary">Fast Results</span>
              </div>
            </div>
          </div>

          {/* Urine Test */}
          <div className="col-lg-4 col-md-6 col-sm-12">
            <div className="card shadow-sm text-center">
              <div className="card-body">
                <h5>Urine Test</h5>
                <p>Price: ₹300</p>
                <span className="text-warning">Recommended</span>
              </div>
            </div>
          </div>

          {/* COVID-19 PCR Test */}
          <div className="col-lg-4 col-md-6 col-sm-12">
            <div className="card shadow-sm text-center">
              <div className="card-body">
                <h5>COVID-19 PCR</h5>
                <p>Price: ₹1200</p>
                <span className="text-danger">High Demand</span>
              </div>
            </div>
          </div>

          {/* Liver Function Test */}
          <div className="col-lg-4 col-md-6 col-sm-12">
            <div className="card shadow-sm text-center">
              <div className="card-body">
                <h5>Liver Function Test</h5>
                <p>Price: ₹700</p>
                <span className="text-info">Standard</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Tests;
