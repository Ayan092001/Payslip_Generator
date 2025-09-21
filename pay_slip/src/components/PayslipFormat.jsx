import React, { useRef } from "react";
import { Table, Typography, Row, Col, Divider, Image, Button } from "antd";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import logo from "../assets/download.png";


const { Title, Text } = Typography;

export default function PayslipFormat({ employee }) {
  const payslipRef = useRef();

  if (!employee) return null;

  // PDF Export Function
  const handleDownloadPDF = async () => {
    const element = payslipRef.current;
    const canvas = await html2canvas(element, { scale: 2 });
    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF("p", "mm", "a4");
    const imgProps = pdf.getImageProperties(imgData);
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
    pdf.save(`${employee.employee_name}_Payslip.pdf`);
  };

  // your existing code...
  const earningsColumns = [
    { title: "Earnings", dataIndex: "name", key: "name" },
    { title: "Amount", dataIndex: "amount", key: "amount" },
  ];
  const deductionsColumns = [
    { title: "Deductions", dataIndex: "name", key: "name" },
    { title: "Amount", dataIndex: "amount", key: "amount" },
  ];

  // Example salary breakdown (same as before)
  const grossSalary =
    Number(employee.base_salary || 0) + Number(employee.overtime_pay || 0);
  const totalDeductions =
    Number(employee.taxes || 0) +
    Number(employee.late_penalties || 0) +
    Number(employee.insurances || 0) +
    Number(employee.absenses || 0);
  const netPay = grossSalary - totalDeductions;

  const earningsData = [
    { key: "1", name: "Base Salary", amount: employee.base_salary },
    { key: "2", name: "Overtime Pay", amount: employee.overtime_pay },
    { key: "3", name: "Hours Worked", amount: employee.hours_worked },
    { key: "4", name: "Hourly Rate", amount: employee.hourly_rate },
    { key: "5", name: "Gross Salary", amount: grossSalary, isBold: true },
  ];

  const deductionsData = [
    { key: "1", name: "Taxes", amount: employee.taxes },
    { key: "2", name: "Late Penalties", amount: employee.late_penalties },
    { key: "3", name: "Insurances", amount: employee.insurances },
    { key: "4", name: "Absences", amount: employee.absenses },
    { key: "5", name: "Total Deductions", amount: totalDeductions, isBold: true },
    { key: "6", name: "Total Payable Amount", amount: netPay, isBold: true },
  ];

  return (
    <div>
      {/* Payslip Content */}
      <div
        ref={payslipRef}
        style={{
          padding: "24px",
          maxWidth: "800px",
          margin: "0 auto",
          border: "1px solid #ddd",
          borderRadius: "8px",
          backgroundColor: "#fff",
          minHeight: "1120px"
        }}
      >
        {/* HEADER */}
        <Row align="middle" gutter={16}>
          <Col>
            <Image src={logo} width={60} preview={false} />

          </Col>
          <Col>
            <Title level={3} style={{ margin: 0 }}>
              Recency Solution Private Limited
            </Title>
          </Col>
        </Row>

        <Divider />

        <Text strong>Start Date:</Text> {employee.start_date} &nbsp;&nbsp;
        <Text strong>End Date:</Text> {employee.end_date} <br />
        <Text strong>Pay Date:</Text> {employee.pay_date}
        <br />
        <br />

        <Text strong>Employee Name:</Text> {employee.employee_name} <br />
        <Text strong>Employee SSN:</Text> {employee.employee_ssn}

        <Divider />

        <Table
          columns={earningsColumns}
          dataSource={earningsData}
          pagination={false}
          rowClassName={(record) => (record.isBold ? "ant-table-row-bold" : "")}
          style={{ marginBottom: "24px" }}
        />

        <Table
          columns={deductionsColumns}
          dataSource={deductionsData}
          pagination={false}
          rowClassName={(record) => (record.isBold ? "ant-table-row-bold" : "")}
        />

        <Divider />

        {/* <Row justify="end">
          <Col>
            <Title style={{alignItems:"center"}} level={5}>Total Payable Amount: {netPay}</Title>
          </Col>
        </Row> */}

        <style>{`
          .ant-table-row-bold td {
            font-weight: bold;
          }
        `}</style>
      </div>

      {/* Download Button */}
      <Row justify="end" style={{ marginTop: 20 }}>
        <Button type="primary" onClick={handleDownloadPDF}>
          Download as PDF
        </Button>
      </Row>
    </div>
  );
}
