//npm init -y
//npm install express cors
//node proxy.js
const express = require("express");
const cors = require("cors");

//setting
const app = express();

app.use(cors({ // Live Server 주소만 허용
    origin: "http://127.0.0.1:5500"
}));

app.use(express.json());

// EXAONE API 프록시
app.post("/api/chat", async (req, res) => {
    try {
        const APIKEY=req.get("Authorization")
        console.log(APIKEY);
        const response = await fetch(
            "https://api.exaone.ai/v1/chat/completions",
            {
                method: "POST",
                headers: {
                    "Authorization": `${APIKEY}`,
                    "Content-Type": "application/json"
                    //"Authorization": `Bearer sk-s7voPvZIzVCvJ1u5ryvF0xXOqLf-HoZvs3LwP2_-7eI`
                },
                body: JSON.stringify(req.body)
            }
        );

        const data = await response.json();

        res.status(response.status).json(data);

    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: "EXAONE API 요청 실패"
        });
    }
});

//실행하는 함수 파트
app.listen(5000, () => {
    console.log("Proxy server running at http://127.0.0.1:3000");
});