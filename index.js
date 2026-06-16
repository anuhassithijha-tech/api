const express = require("express");
const axios = require("axios");
const cheerio = require("cheerio");

const app = express();

app.get("/movie", async (req, res) => {
    const q = req.query.q;

    if (!q) {
        return res.status(400).json({
            status: false,
            message: "Query required"
        });
    }

    try {
        const { data } = await axios.get(
            `https://cinesubz.net/?s=${encodeURIComponent(q)}`
        );

        const $ = cheerio.load(data);
        const results = [];

        $(".item").each((i, el) => {
            results.push({
                title: $(el).find("h3 a").text().trim(),
                url: $(el).find("h3 a").attr("href"),
                image: $(el).find("img").attr("src")
            });
        });

        res.json({
            status: true,
            count: results.length,
            results
        });

    } catch (err) {
        res.status(500).json({
            status: false,
            message: err.message
        });
    }
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
