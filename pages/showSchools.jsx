
import { useEffect, useState } from "react";

export default function ShowSchools() {
  const [schools, setSchools] = useState([]);

  useEffect(() => {
    fetch("/api/getSchools")
      .then((res) => res.json())
      .then((data) => setSchools(data));
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-6">Schools</h1>

      {schools.length === 0 ? (
        <p className="text-center text-gray-600">No schools found.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {schools.map((school) => (
            <div
              key={school.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition"
            >
              <img
                src={school.image || "/default-school.jpg"}
                alt={school.name}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h2 className="text-xl font-semibold mb-2">{school.name}</h2>
                <p className="text-gray-600 text-sm">{school.address}</p>
                <p className="text-gray-600 text-sm">{school.city}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
