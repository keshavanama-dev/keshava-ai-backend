const express = require("express");
const cors = require("cors");
const OpenAI = require("openai");

const app = express();

app.use(cors());
app.use(express.json());

const ai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
    });

    app.get("/", (req, res) => {
        res.send("KESHAVA AI is Running! 🚀");
        });

        // AI CHAT
        app.post("/chat", async (req, res) => {
            try {
                    const response = await ai.responses.create({
                                model: "gpt-6.2-sol",
                                            input: req.body.message
                                                    });

                                                            res.json({
                                                                        answer: response.output_text
                                                                                });

                                                                                    } catch (error) {
                                                                                            res.status(500).json({
                                                                                                        error: error.message
                                                                                                                });
                                                                                                                    }
                                                                                                                    });

                                                                                                                    // AI IMAGE GENERATOR
                                                                                                                    app.post("/generate-image", async (req, res) => {
                                                                                                                        try {
                                                                                                                                const result = await ai.images.generate({
                                                                                                                                            model: "gpt-image-2.5-flare",
                                                                                                                                                        prompt: req.body.prompt,
                                                                                                                                                                    size: "1024x1024",
                                                                                                                                                                                quality: "high"
                                                                                                                                                                                        });

                                                                                                                                                                                                res.json({
                                                                                                                                                                                                            image: result.data[0].b64_json
                                                                                                                                                                                                                    });

                                                                                                                                                                                                                        } catch (error) {
                                                                                                                                                                                                                                res.status(500).json({
                                                                                                                                                                                                                                            error: error.message
                                                                                                                                                                                                                                                    });
                                                                                                                                                                                                                                                        }
                                                                                                                                                                                                                                                        });

                                                                                                                                                              const PORT = process.env.PORT || 3000;

                                                                                                                                                              app.listen(PORT, "0.0.0.0", () => {})
                                                                                                                                                                console.log(`KESHAVA AI running on port ${PORT}`);
                                                                                                                                                                });