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
 *
 * FIX: Using `key={language}` forces a remount when the language prop changes.
 * Monaco's `defaultLanguage` is only read once; we must remount to switch languages.
 */

export default function CodeEditor({ language = 'javascript', value = '', onChange = () => {}, theme = 'vs-light' }) {
  return (
    <div className="w-full h-full rounded-lg overflow-hidden border border-[#a64d55]/20">
      <Editor
        key={language}
        height="100%"
        language={language}
        value={value}
        onChange={(code) => onChange(code)}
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
