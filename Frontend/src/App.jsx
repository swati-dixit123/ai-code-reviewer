import { useState, useEffect } from 'react'
import "prismjs/themes/prism-tomorrow.css"
import Editor from "react-simple-code-editor"
import prism from "prismjs"
import Markdown from "react-markdown"
import rehypeHighlight from "rehype-highlight"
import "highlight.js/styles/github-dark.css"
import axios from 'axios'
import './App.css'

function App() {

  const [code, setCode] = useState(`function sum() {
  return 1 + 1
}`)

  const [review, setReview] = useState("")

  useEffect(() => {
    prism.highlightAll()
  }, [])

  async function handleAction(type) {

    try {

      const response = await axios.post(
        "https://ai-code-reviewer-7yrr.onrender.com/ai/get-review",
        {
          code: code,
          type: type
        }
      )

      setReview(response.data.result)

    } catch (error) {
      console.error(error)
      setReview("Error fetching response")
    }

  }

  return (
    <>
      <main>

        {/* LEFT PANEL */}
        <div className="left">

          <div className="code">
            <Editor
              value={code}
              onValueChange={code => setCode(code)}
              highlight={code =>
                prism.highlight(code, prism.languages.javascript, "javascript")
              }
              padding={10}
              style={{
                fontFamily: '"Fira code", "Fira Mono", monospace',
                fontSize: 16,
                border: "1px solid #ddd",
                borderRadius: "5px",
                height: "100%",
                width: "100%"
              }}
            />
          </div>

          <div className="buttons">

            <button onClick={() => handleAction("review")}>
              Review Code
            </button>

            <button onClick={() => handleAction("optimize")}>
              Optimize Code
            </button>

            <button onClick={() => handleAction("explain")}>
              Explain Code
            </button>

          </div>

        </div>

        {/* RIGHT PANEL */}
        <div className="right">

          <Markdown rehypePlugins={[rehypeHighlight]}>
            {review}
          </Markdown>

        </div>

      </main>
    </>
  )
}

export default App