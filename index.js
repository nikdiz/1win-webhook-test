import express from "express";

const app = express();

app.get("/", (req, res) => {
    console.log("📥 Новый запрос от 1WIN:");
    console.log("Параметры запроса:", req.query);
    console.log("Заголовки:", req.headers);
    res.send("OK");
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`🚀 Сервер слушает на порту ${port}`));
