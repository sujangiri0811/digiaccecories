import "dotenv/config";
import app from "./app.js";
import connectDB from "./config/db.js";

const PORT = process.env.PORT || 5000;

try {
  await connectDB();

  const server = app.listen(PORT, () => {
    console.log(`Server: http://localhost:${PORT}`);
  });

  server.on("error", (error) => {
    console.error("Server failed:", error.message);
    process.exit(1);
  });
} catch (error) {
  console.error("Startup failed:", error.message);
  process.exit(1);
}
