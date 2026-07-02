const sendFrontendLog = async ({ stack = "frontend", level = "info", package: pkg = "frontend", message }) => {
  const payload = {
    stack,
    level,
    package: pkg,
    message,
    time: new Date().toISOString()
  };

  console.log("Frontend log:", payload);

  try {
    await fetch("http://localhost:4000/api/log", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    });
  } catch (err) {
    console.log("Frontend log failed:", err);
  }
};

export default sendFrontendLog;
