import Editor, { loader, Monaco } from "@monaco-editor/react"
import useTheme from "hooks/useTheme"
import monacoPackage from "monaco-editor/package.json"
import codeAsString from "./code-as-string"
import React, { useCallback, useEffect, useRef } from "react"
import { styled } from "stitches.config"
import { IMonaco, IMonacoEditor } from "types"
import type * as MonacoEditor from "monaco-editor"

loader.config({ paths: { vs: `/monaco/${monacoPackage.version}/vs` } })
const configured = new WeakSet<Monaco>()

interface Props {
  value: string
  error: { line: number }
  fontSize: number
  monacoRef?: React.MutableRefObject<IMonaco>
  editorRef?: React.MutableRefObject<IMonacoEditor>
  readOnly?: boolean
  onMount?: (value: string, editor: IMonacoEditor) => void
  onUnmount?: (editor: IMonacoEditor) => void
  onChange?: (value: string, editor: IMonacoEditor) => void
  onSave?: (value: string, editor: IMonacoEditor) => void
  onError?: (error: Error, line: number, col: number) => void
  onKey?: () => void
}

export default function CodeEditor({
  editorRef,
  monacoRef,
  fontSize,
  value,
  error,
  readOnly,
  onChange,
  onSave,
  onKey,
}: Props) {
  const { theme } = useTheme()
  const rEditor = useRef<IMonacoEditor>(null)
  const rMonaco = useRef<IMonaco>(null)

  const handleBeforeMount = useCallback((monaco: Monaco) => {
    if (monacoRef) {
      monacoRef.current = monaco
    }
    rMonaco.current = monaco

    if (configured.has(monaco)) return
    configured.add(monaco)
    const typescript = (
      monaco as Monaco & {
        typescript: typeof MonacoEditor.typescript
      }
    ).typescript

    typescript.javascriptDefaults.setCompilerOptions({
      allowJs: true,
      checkJs: false,
      strict: false,
      noLib: true,
      lib: ["es6"],
      target: typescript.ScriptTarget.ES2015,
      allowNonTsExtensions: true,
    })

    typescript.typescriptDefaults.setEagerModelSync(true)

    typescript.javascriptDefaults.setEagerModelSync(true)

    typescript.javascriptDefaults.setDiagnosticsOptions({
      noSemanticValidation: true,
      noSyntaxValidation: true,
    })

    typescript.typescriptDefaults.setDiagnosticsOptions({
      noSemanticValidation: true,
      noSyntaxValidation: true,
    })

    typescript.javascriptDefaults.addExtraLib(codeAsString)

    monaco.languages.registerDocumentFormattingEditProvider("javascript", {
      async provideDocumentFormattingEdits(model) {
        const [prettier, babel, estree] = await Promise.all([
          import("prettier/standalone"),
          import("prettier/plugins/babel"),
          import("prettier/plugins/estree"),
        ])
        const text = await prettier.format(model.getValue(), {
          parser: "babel",
          plugins: [babel, estree],
          singleQuote: true,
          trailingComma: "es5",
          semi: false,
        })

        return [
          {
            range: model.getFullModelRange(),
            text,
          },
        ]
      },
    })
  }, [])

  const handleMount = useCallback((editor: IMonacoEditor) => {
    if (editorRef) {
      editorRef.current = editor
    }
    rEditor.current = editor

    editor.updateOptions({
      fontSize,
      wordBasedSuggestions: "off",
      minimap: { enabled: false },
      lightbulb: {
        enabled: "off" as MonacoEditor.editor.ShowLightbulbIconMode,
      },
      readOnly,
    })
  }, [])

  const handleChange = useCallback((code: string | undefined) => {
    onChange(code, rEditor.current)
  }, [])

  const handleKeydown = useCallback(
    (e: React.KeyboardEvent<HTMLDivElement>) => {
      onKey?.()
      e.stopPropagation()
      const metaKey = navigator.platform.match("Mac") ? e.metaKey : e.ctrlKey
      if (e.key === "s" && metaKey) {
        const editor = rEditor.current
        e.preventDefault()
        if (!editor || readOnly) return
        editor
          .getAction("editor.action.formatDocument")
          .run()
          .catch(() => undefined)
          .then(() => {
            if (editor.getModel()) onSave(editor.getValue(), editor)
          })

        e.preventDefault()
      }
      if (e.key === "p" && metaKey) {
        e.preventDefault()
      }
      if (e.key === "d" && metaKey) {
        e.preventDefault()
      }
    },
    []
  )

  const handleKeyUp = useCallback(
    (e: React.KeyboardEvent<HTMLDivElement>) => e.stopPropagation(),
    []
  )

  const rDecorations = useRef<string[]>([])

  useEffect(() => {
    const monaco = rMonaco.current
    if (!monaco) return
    const editor = rEditor.current
    if (!editor) return

    if (!error) {
      rDecorations.current = editor.deltaDecorations(rDecorations.current, [])
      return
    }

    if (!error.line) return

    rDecorations.current = editor.deltaDecorations(rDecorations.current, [
      {
        range: new monaco.Range(
          Number(error.line) - 1,
          0,
          Number(error.line) - 1,
          0
        ),
        options: {
          isWholeLine: true,
          className: "editorLineError",
        },
      },
    ])
  }, [error])

  useEffect(() => {
    const monaco = rMonaco.current
    if (!monaco) return
    monaco.editor.setTheme(theme === "dark" ? "vs-dark" : "light")
  }, [theme])

  useEffect(() => {
    const editor = rEditor.current
    if (!editor) return

    editor.updateOptions({
      fontSize,
    })
  }, [fontSize])

  return (
    <EditorContainer onKeyDown={handleKeydown} onKeyUp={handleKeyUp}>
      <Editor
        height="100%"
        language="javascript"
        options={{ occurrencesHighlight: "off" }}
        value={value}
        theme={theme === "dark" ? "vs-dark" : "light"}
        beforeMount={handleBeforeMount}
        onMount={handleMount}
        onChange={handleChange}
      />
    </EditorContainer>
  )
}

const EditorContainer = styled("div", {
  height: "100%",
  pointerEvents: "all",
  userSelect: "all",

  ".editorLineError": {
    backgroundColor: "$lineError",
  },
})
