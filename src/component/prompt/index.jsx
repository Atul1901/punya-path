import React, { useState } from "react";
import "./prompt.less";

function Prompt() {
  const [inputValue, setInputValue] = useState("");
  const [outputValue, setOutputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleInputChange = (event) => {
    setInputValue(event.target.value);
    setError("");
  };

  const callHuggingFaceAPI = async (input) => {
    const API_TOKEN = process.env.REACT_APP_HUGGING_FACE_TOKEN;

    if (!API_TOKEN) {
      throw new Error("Hugging Face API token is not configured");
    }

    try {
      const response = await fetch(
        "https://api-inference.huggingface.co/models/gpt2",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${API_TOKEN}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            inputs: input,
            parameters: {
              max_length: 150,
              temperature: 0.9,
              do_sample: true,
            },
          }),
        }
      );

      console.log("Response status:", response.status);

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(
          `HTTP error! status: ${response.status}, message: ${
            errorData.error || response.statusText
          }`
        );
      }

      const data = await response.json();
      console.log("API response:", data);

      if (Array.isArray(data) && data[0]?.generated_text) {
        return data[0].generated_text;
      } else if (data.generated_text) {
        return data.generated_text;
      } else {
        return "No text generated. Response: " + JSON.stringify(data);
      }
    } catch (error) {
      console.error("API call failed:", error);
      throw new Error(`Hugging Face API error: ${error.message}`);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!inputValue.trim()) {
      setError("Please enter some input");
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      const result = await callHuggingFaceAPI(inputValue);
      setOutputValue(result);
    } catch (error) {
      console.error("API Error:", error);
      setError(`Error: ${error.message}`);
      setOutputValue("");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={"container"}>
      <form onSubmit={handleSubmit} className={"form"}>
        <div className={"inputSection"}>
          <label htmlFor="input-field" className={"label"}>
            Input:
          </label>
          <textarea
            id="input-field"
            value={inputValue}
            onChange={handleInputChange}
            placeholder="Enter your prompt here..."
            className={"inputField"}
            rows={4}
            disabled={isLoading}
          />
        </div>

        <button
          type="submit"
          className={"submitButton"}
          disabled={isLoading || !inputValue.trim()}
        >
          {isLoading ? "Processing..." : "Generate Response"}
        </button>

        {error && <div className={"errorMessage"}>{error}</div>}

        <div className={"outputSection"}>
          <label htmlFor="output-field" className={"label"}>
            Output:
          </label>
          <div id="output-field" className={"outputField"}>
            {isLoading
              ? "Generating response..."
              : outputValue || "Output will appear here..."}
          </div>
        </div>
      </form>
    </div>
  );
}

export default Prompt;
