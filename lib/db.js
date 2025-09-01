import mysql from "mysql2/promise";

export async function connectDB() {
  const connection = await mysql.createConnection({
    host: "localhost",
    user: "root",       // change if needed
    password: "Mishra2245%2245",
    database: "schoolmanagement",
  });
  return connection;
}
