const express = require("express");
const { verifyAgentId } = require("./src/verification");
const app = express();

app.use(express.json());
app.post("/verify-agent", (req, res) => {
    const result = verifyAgentId(req.body.agentId);

    res.json({
        project: "SharedLedger",
        verification: result
    });
});
app.get("/", (req, res) => {
  res.json({
    project: "SharedLedger",
    status: "Running",
    message: "Welcome to SharedLedger API"
  });
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`SharedLedger running on port ${PORT}`);
});
