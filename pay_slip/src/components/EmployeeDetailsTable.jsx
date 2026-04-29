import React, { useEffect, useState } from "react";
import { Table, Button, Modal, Typography } from "antd";
import PayslipFormat from "../components/PayslipFormat";
import { Link, useNavigate } from "react-router-dom";


const { Title } = Typography;

export default function EmployeeDetailsTable() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const navigate = useNavigate();
  const BASE_URL = import.meta.env.VITE_API_URL;

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${BASE_URL}/getEmployeeList`);
      const result = await res.json();
      setData(result);
    } catch (err) {
      console.error("Error fetching employees:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleGeneratePaySlip = (record) => {
    setSelectedEmployee(record);
    setIsModalOpen(true);
  };

  const handleClose = () => {
    setIsModalOpen(false);
    setSelectedEmployee(null);
  };

  const columns = [
    { title: "Id", dataIndex: "id", key: "id" },
    {
      title: "Employee Name",
      dataIndex: "employee_name",
      key: "employee_name",
    },
    { title: "Employee SSN", dataIndex: "employee_ssn", key: "employee_ssn" },
    { title: "Base Salary", dataIndex: "base_salary", key: "base_salary" },
    { title: "Overtime Pay", dataIndex: "overtime_pay", key: "overtime_pay" },
    { title: "Hours Worked", dataIndex: "hours_worked", key: "hours_worked" },
    { title: "Hourly Rate", dataIndex: "hourly_rate", key: "hourly_rate" },
    { title: "Taxes", dataIndex: "taxes", key: "taxes" },
    {
      title: "Late Penalties",
      dataIndex: "late_penalties",
      key: "late_penalties",
    },
    { title: "Insurances", dataIndex: "insurances", key: "insurances" },
    { title: "Absenses", dataIndex: "absenses", key: "absenses" },
    { title: "Start Date", dataIndex: "start_date", key: "start_date" },
    { title: "End Date", dataIndex: "end_date", key: "end_date" },
    { title: "Pay Date", dataIndex: "pay_date", key: "pay_date" },
    {
      title: "Action",
      key: "action",
      render: (_, record) => (
        <Button type="primary" onClick={() => handleGeneratePaySlip(record)}>
          Generate Pay Slip
        </Button>
      ),
    },
  ];

  return (
    <div style={{ padding: 20 }}>
      <Title level={3}>Employee Details</Title>

      <Table
        dataSource={data}
        columns={columns}
        loading={loading}
        rowKey="id"
        scroll={{ x: true }}
      />
      <div style={{ display: "flex", justifyContent: "center", marginTop: 16, fontSize: '18px' }}>
        <p>
          Want to add another employee? <Link to="/form">Click here</Link>
        </p>
      </div>

      <Modal
        title="Employee Pay Slip"
        open={isModalOpen}
        onCancel={handleClose}
        footer={null}
        width={800}
      >
        {selectedEmployee && <PayslipFormat employee={selectedEmployee} />}
      </Modal>
    </div>
  );
}
