export default function Academic() {
  // Example data
  const semesters = [
    { sem: "Semester 1", sgpa: 6.52},
    { sem: "Semester 2", sgpa: 7.05 },
    { sem: "Semester 3", sgpa: 6.79 },
    { sem: "Semester 4", sgpa: 7.17 },
  ];

  // Calculate CGPA
  const cgpa =
    semesters.reduce((total, s) => total + s.sgpa, 0) / semesters.length;

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-4">Academic Progress</h1>
      
      <table className="min-w-full border border-gray-300 text-left">
        <thead className="bg-blue-600 text-white">
          <tr>
            <th className="px-4 py-2 border">Semester</th>
            <th className="px-4 py-2 border">SGPA</th>
          </tr>
        </thead>
        <tbody>
          {semesters.map((s, idx) => (
            <tr key={idx} className="hover:bg-gray-100">
              <td className="px-4 py-2 border">{s.sem}</td>
              <td className="px-4 py-2 border">{s.sgpa}</td>
            </tr>
          ))}
          <tr className="bg-gray-200 font-bold">
            <td className="px-4 py-2 border">CGPA</td>
            <td className="px-4 py-2 border">{cgpa.toFixed(2)}</td>
          </tr>
        </tbody>
      </table>
      <div className="mt-20">
        <a className="text-3xl font-bold mt-3 text-blue-700" href="https://result.rgpv.ac.in/Result/BErslt.aspx">View your B.tech result </a>
      </div>
    </div>
  );
}
