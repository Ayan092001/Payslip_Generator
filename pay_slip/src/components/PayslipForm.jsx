import React, { useState } from "react";
import axios from "axios";
import { useNavigate, useLocation } from "react-router-dom";

export default function PayslipForm() {
  const [formData, setFormData] = useState({
    employee_name: "",
    employee_ssn: "",
    base_salary: "",
    overtime_pay: "",
    hours_worked: "",
    hourly_rate: "",
    gross_salary: "",
    taxes: "",
    late_penalties: "",
    insurances: "",
    absenses: "",
    start_date: "",
    end_date: "",
    pay_date: "",
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:8081/", formData);
      alert("Payslip saved successfully!");
      navigate("/"); // 👈 navigate to your table page
    } catch (error) {
      console.error(error);
      alert("Error saving payslip");
    }
  };

  const handlePrint = () => {
    const printContent = `
      <h1>Payslip Preview</h1>
      <p><b>Employee Name:</b> ${formData.employeeName}</p>
      <p><b>Employee SSN:</b> ${formData.employeeSSN}</p>
      <p><b>Base Salary:</b> ${formData.baseSalary}</p>
      <p><b>Overtime Pay:</b> ${formData.overtimePay}</p>
      <p><b>Hours Worked:</b> ${formData.hoursWorked}</p>
      <p><b>Hourly Rate:</b> ${formData.hourlyRate}</p>
      <p><b>Gross Salary:</b> ${formData.grossSalary}</p>
      <p><b>Taxes:</b> ${formData.taxes}</p>
      <p><b>Late Penalties:</b> ${formData.latePenalties}</p>
      <p><b>Insurance:</b> ${formData.insurance}</p>
      <p><b>Absences:</b> ${formData.absences}</p>
      <p><b>Start Date:</b> ${formData.startDate}</p>
      <p><b>End Date:</b> ${formData.endDate}</p>
      <p><b>Pay Date:</b> ${formData.payDate}</p>
    `;
    const printWindow = window.open("", "", "height=600,width=800");
    printWindow.document.write(printContent);
    printWindow.document.close();
    printWindow.print();
  };

  const containerStyle = {
    maxWidth: "700px",
    margin: "30px auto",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    backgroundColor: "#fff",
    fontFamily: "Arial, sans-serif",
  };

  const headingStyle = {
    fontSize: "24px",
    fontWeight: "bold",
    marginBottom: "20px",
    textAlign: "center",
    color: "#333",
  };

  const formStyle = {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "16px",
  };

  const fieldStyle = {
    display: "flex",
    flexDirection: "column",
  };

  const labelStyle = {
    fontSize: "14px",
    marginBottom: "6px",
    fontWeight: "600",
    color: "#444",
  };

  const inputStyle = {
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    outline: "none",
    fontSize: "14px",
  };

  const buttonRowStyle = {
    gridColumn: "span 2",
    display: "flex",
    justifyContent: "space-between",
    marginTop: "20px",
  };

  const buttonStyle = {
    padding: "10px 18px",
    border: "none",
    borderRadius: "6px",
    fontSize: "14px",
    cursor: "pointer",
    color: "#fff",
  };

  return (
    <div style={containerStyle}>
      <h2 style={headingStyle}>Payslip Generator</h2>
      <form onSubmit={handleSubmit} style={formStyle}>
        {Object.keys(formData).map((field) => (
          <div key={field} style={fieldStyle}>
            <label style={labelStyle}>{field.replace(/([A-Z])/g, " $1")}</label>
            <input
              type={field.toLowerCase().includes("date") ? "date" : "text"}
              name={field}
              value={formData[field]}
              onChange={handleChange}
              style={inputStyle}
            />
          </div>
        ))}
        <div style={buttonRowStyle}>
          <button
            type="submit"
            style={{ ...buttonStyle, backgroundColor: "#007BFF" }}
          >
            Submit
          </button>
          {/* <button
            type="button"
            // onClick={handlePrint}
            style={{ ...buttonStyle, backgroundColor: "#28A745" }}
          >
            Generate Payslip
          </button> */}
        </div>
      </form>
    </div>
  );
}
