import { useState } from 'react';
import Editor from '@monaco-editor/react';

/**
 * CodeEditor Component
 * 
 * WHY Monaco Editor?
 * - Industry-standard (VS Code uses it)
 * - Syntax highlighting for 100+ languages
 * - Auto-complete, error detection
 * - Customizable themes & colors
 * - Lightweight & performant
 */

export default function CodeEditor({ language = 'javascript', value = '', onChange = () => {} }) {
  const [theme] = useState('light');

  const handleEditorChange = (code) => {
    onChange(code);
  };

  return (
    <div className="w-full h-full rounded-lg overflow-hidden border border-[#a64d55]/20">
      <Editor
        height="100%"
        defaultLanguage={language}
        value={value}
        onChange={handleEditorChange}
        theme={theme}
        options={{
          minimap: { enabled: false },
          fontSize: 14,
          fontFamily: 'Fira Code, monospace',
          wordWrap: 'on',
          automaticLayout: true,
          scrollBeyondLastLine: false,
          padding: { top: 16, bottom: 16 },
          lineNumbers: 'on',
          scrollbar: {
            vertical: 'auto',
            horizontal: 'auto',
            useShadows: false,
            verticalSliderSize: 8,
            verticalHasArrows: false,
            horizontalHasArrows: false,
          },
        }}
      />
    </div>
  );
}
