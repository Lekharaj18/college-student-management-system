import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip
} from "recharts";

function DashboardCharts() {

  const data = [
    { name: "CS", students: 40 },
    { name: "IT", students: 30 },
    { name: "ENTC", students: 20 }
  ];

  return (

    <BarChart
      width={500}
      height={300}
      data={data}
    >

      <XAxis dataKey="name" />
      <YAxis />
      <Tooltip />
      <Bar dataKey="students" fill="#8884d8" />

    </BarChart>
  );
}

export default DashboardCharts;