import express from "express";

const app = express();
app.use(express.static("public"));

app.listen(5173, () => {
  console.log("WebXR running on http://localhost:5173");
});
