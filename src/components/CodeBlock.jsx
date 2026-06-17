import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism'

/**
 * Python code block. `lit` = number of lines currently revealed (lines beyond
 * it appear dimmed). `current` = [start,end] (1-based, inclusive) lines to
 * highlight as the "active" block for the current step.
 */
export default function CodeBlock({ code, lit = 0, current = null, title = 'mfcc_demo.py' }) {
  return (
    <div className="code-panel">
      <div className="code-head">
        <span className="dot3" style={{ background: '#ff5f56' }} />
        <span className="dot3" style={{ background: '#ffbd2e' }} />
        <span className="dot3" style={{ background: '#27c93f' }} />
        <span style={{ marginLeft: '0.6rem' }}>{title}</span>
      </div>
      <SyntaxHighlighter
        language="python"
        style={vscDarkPlus}
        wrapLines
        showLineNumbers
        className="code-body"
        lineNumberStyle={{ color: '#3d4a6b', minWidth: '2.2em' }}
        lineProps={(lineNumber) => {
          const isLit = lineNumber <= lit
          const isCurrent =
            current && lineNumber >= current[0] && lineNumber <= current[1]
          const cls = ['code-line']
          if (isLit) cls.push('lit')
          if (isCurrent) cls.push('current')
          return { className: cls.join(' ') }
        }}
      >
        {code}
      </SyntaxHighlighter>
    </div>
  )
}
