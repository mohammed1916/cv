import { useMemo, useState } from "react";

import PlaygroundDialog from "./PlaygroundDialog";
import JsonInputField from "../components/shared/JsonInputField";

const KIND_OPTIONS = [
  { value: "auto", label: "Auto" },
  { value: "sequence", label: "Sequence" },
  { value: "grid", label: "Grid" },
  { value: "associative", label: "Associative" },
  { value: "graph", label: "Graph" },
  { value: "tree", label: "Tree" },
  { value: "heap", label: "Heap" },
  { value: "scalar", label: "Scalar" },
];

const SEQUENCE_VIEWS = [
  { value: "cells", label: "Cells" },
  { value: "bars", label: "Bars" },
  { value: "line", label: "Line" },
];

const POINTER_MODES = [
  { value: "index", label: "Index" },
  { value: "value", label: "Matching value" },
];

function inferredKind(variable) {
  const kind = String(
    variable?.suggestedKind
    ?? variable?.category
    ?? variable?.type
    ?? "scalar",
  ).toLowerCase();
  const name = String(variable?.name ?? "").toLowerCase();
  if (kind === "heap" || name === "heap" || name.endsWith("heap") || name.includes("priority_queue")) {
    return "heap";
  }
  if (["array", "list", "tuple", "deque", "string", "sequence"].includes(kind)) {
    return "sequence";
  }
  if (["matrix", "table", "dp", "heatmap", "grid"].includes(kind)) return "grid";
  if (["map", "dict", "set", "counter", "associative"].includes(kind)) {
    return "associative";
  }
  if (kind === "graph" || kind === "tree") return kind;
  return "scalar";
}

function effectiveKind(variable, binding) {
  return binding?.kind == null || binding.kind === "" || binding.kind === "auto"
    ? inferredKind(variable)
    : binding.kind;
}

export default function PythonTraceControls({
  entryValue = "",
  onEntryChange,
  inputValue,
  onInputChange,
  inputError,
  variables = [],
  variablesStale = false,
  bindings = {},
  onBindingsChange,
  onSuggestVisuals,
  onGenerateInputs,
  onProposeWorkspace,
  isSuggestingVisuals = false,
  aiFeedback,
  traceError,
  disabled = false,
}) {
  const [inputAssistantOpen, setInputAssistantOpen] = useState(false);
  const [tab, setTab] = useState("inputs");
  const [aiInputPrompt, setAiInputPrompt] = useState("");
  // The first input is the reset point for the JSON field.
  const [initialInput] = useState(inputValue);
  const sequenceVariables = useMemo(
    () => variables.filter((variable) => {
      const binding = bindings[String(variable.name)] ?? {};
      return binding.enabled !== false && effectiveKind(variable, binding) === "sequence";
    }),
    [bindings, variables],
  );
  const sequenceNames = useMemo(
    () => new Set(sequenceVariables.map((variable) => String(variable.name))),
    [sequenceVariables],
  );
  const enabledCount = variables.filter(
    (variable) => bindings[String(variable.name)]?.enabled,
  ).length;
  // The flow reads top to bottom: Entry (optional) -> Inputs -> Visuals -> Run. Each step reports its state,
  // and one sentence says what to do next, so the user never has to guess which control matters now.
  const inputsState = inputError ? "error" : "ok";
  const visualsNeedRun = variables.length === 0 || variablesStale;
  const visualsState = visualsNeedRun ? "pending" : enabledCount === 0 ? "pending" : "ok";
  const nextAction = disabled
    ? "Python is tracing now. You can edit once the run finishes."
    : inputError
      ? "Step 2: fix the Method arguments JSON, then press Run."
      : visualsNeedRun
        ? "Press Run to discover the variables, then choose what to draw in step 3."
        : enabledCount === 0
          ? "Step 3: turn on at least one variable to draw it."
          : "Ready. Press Run to draw the enabled visuals.";
  const suggestionBlockedReason = disabled
    ? "Python is tracing now. Suggestions unlock when the run finishes."
    : "";

  const updateBinding = (variable, patch) => {
    const name = String(variable.name);
    const current = bindings[name] ?? {};
    const next = {
      ...current,
      ...patch,
      ...(Object.hasOwn(patch, "role") ? { roleExplicit: true } : null),
    };
    const kind = effectiveKind(variable, next);

    if (kind !== "scalar") {
      next.role = "value";
      next.target = null;
      next.pointerMode = null;
    } else if (next.role === "pointer") {
      next.target = sequenceNames.has(next.target)
        ? next.target
        : (sequenceVariables[0]?.name ?? null);
      next.pointerMode = ["index", "value"].includes(next.pointerMode)
        ? next.pointerMode
        : (variable.loopRole === "value" ? "value" : "index");
    }

    onBindingsChange?.({ ...bindings, [name]: next });
  };

  return (
    <section
      className="runtime-playground__trace-config"
      aria-label="Python trace configuration"
      aria-busy={disabled || undefined}
    >
      <p className="runtime-playground__trace-next" role="status">{nextAction}</p>
      <div className="runtime-playground__trace-tabs" role="tablist" aria-label="Trace configuration">
        <button
          id="runtime-playground-inputs-tab"
          type="button"
          role="tab"
          aria-selected={tab === "inputs"}
          aria-controls="runtime-playground-inputs-pane"
          className={tab === "inputs" ? "is-active" : ""}
          onClick={() => setTab("inputs")}
        >
          Inputs
          <span className={`runtime-playground__trace-dot is-${inputsState}`} role="img" aria-label={inputError ? "Needs fixing" : "Ready"} />
        </button>
        <button
          id="runtime-playground-visuals-tab"
          type="button"
          role="tab"
          aria-selected={tab === "visuals"}
          aria-controls="runtime-playground-visuals-pane"
          className={tab === "visuals" ? "is-active" : ""}
          onClick={() => setTab("visuals")}
        >
          Visuals
          <span className={`runtime-playground__trace-count is-${visualsState}`}>{visualsNeedRun ? "Run first" : `${enabledCount}/${variables.length} on`}</span>
        </button>
      </div>

      {tab === "inputs" ? (
        <div
          id="runtime-playground-inputs-pane"
          className="runtime-playground__trace-pane runtime-playground__trace-fields"
          role="tabpanel"
          aria-labelledby="runtime-playground-inputs-tab"
        >
          <label htmlFor="runtime-playground-python-entry">
            Entry <em>(optional)</em>
            <small>Optional, for example Solution.maxProfit</small>
          </label>
          <input
            id="runtime-playground-python-entry"
            type="text"
            value={entryValue}
            placeholder="Auto-detect one public method"
            onChange={(event) => onEntryChange?.(event.target.value)}
            autoComplete="off"
            spellCheck={false}
            disabled={disabled}
          />

          <JsonInputField
            id="runtime-playground-python-input"
            title="Method arguments"
            helper="Any JSON value; objects become keyword arguments"
            value={inputValue}
            onChange={(next) => onInputChange?.(next)}
            fallback={initialInput}
            actions={<button type="button" className="runtime-playground__generate-btn" onClick={() => setInputAssistantOpen(true)}>✨ Generate test case with AI</button>}
          />
          {inputError && (
            <p id="runtime-playground-python-input-error" className="runtime-playground__trace-error" role="alert">
              {inputError}
            </p>
          )}
          {inputAssistantOpen && <PlaygroundDialog title="Create a test case" onClose={() => setInputAssistantOpen(false)}>
          <div className="runtime-playground__input-ai">
            <label htmlFor="runtime-playground-python-input-prompt">
              What would you like to test?
              <small>Describe the case, constraints, or behavior you want to visualize</small>
            </label>
            <textarea
              id="runtime-playground-python-input-prompt"
              value={aiInputPrompt}
              onChange={(event) => setAiInputPrompt(event.target.value)}
              placeholder="Example: Three sorted linked lists with duplicates and negative values"
              spellCheck={false}
              disabled={disabled || isSuggestingVisuals}
            />
            <div className="runtime-playground__input-ai-actions">
              <button
                type="button"
                onClick={() => onGenerateInputs?.(aiInputPrompt)}
                disabled={disabled || isSuggestingVisuals}
              >
                {isSuggestingVisuals ? "Generating..." : "Generate inputs"}
              </button>
              <button
                type="button"
                onClick={() => onProposeWorkspace?.(aiInputPrompt)}
                disabled={disabled || isSuggestingVisuals || !aiInputPrompt.trim()}
              >
                Propose code & inputs
              </button>
            </div>
            {aiFeedback?.message && <p role={aiFeedback.phase === 'error' ? 'alert' : 'status'}>{aiFeedback.message}</p>}
            <label htmlFor="ai-generated-input-preview">Generated inputs <small>Shown here; edit them in Method arguments on the Inputs step</small></label>
            <textarea id="ai-generated-input-preview" value={inputValue} readOnly disabled={disabled || isSuggestingVisuals} spellCheck={false} />
            {inputError && <p role="alert">{inputError}</p>}
            <button type="button" onClick={() => setInputAssistantOpen(false)}>Done · return to workspace</button>
          </div>
          </PlaygroundDialog>}
        </div>
      ) : (
        <div
          id="runtime-playground-visuals-pane"
          className="runtime-playground__trace-pane runtime-playground__bindings"
          role="tabpanel"
          aria-labelledby="runtime-playground-visuals-tab"
        >
          <div className="runtime-playground__trace-ai">
            <span>
              <strong>AI layout</strong>
              <small>Sends code and a bounded trace summary to the selected AI provider.</small>
            </span>
          <button
            type="button"
            onClick={() => onSuggestVisuals?.()}
            disabled={disabled || isSuggestingVisuals}
            aria-describedby={suggestionBlockedReason ? "runtime-playground-ai-suggestion-reason" : undefined}
            title={suggestionBlockedReason || "Suggest a visual layout with the selected AI provider"}
          >
            {isSuggestingVisuals
              ? "Suggesting..."
              : disabled
                ? "Tracing..."
                : variables.length === 0 || variablesStale || inputError || traceError
                  ? "AI generate inputs"
                  : "Suggest visuals"}
          </button>
          </div>
          {aiFeedback?.message && (
            <p
              className={`runtime-playground__trace-ai-feedback runtime-playground__trace-ai-feedback--${aiFeedback.phase}`}
              role={aiFeedback.phase === "error" ? "alert" : "status"}
            >
              {aiFeedback.message}
            </p>
          )}
          {suggestionBlockedReason && (
            <p
              id="runtime-playground-ai-suggestion-reason"
              className="runtime-playground__trace-ai-reason"
              role="status"
            >
              {suggestionBlockedReason}
            </p>
          )}
          {variables.length === 0 ? (
            <p className="runtime-playground__trace-empty" role="status">
              {variablesStale
                ? "Source or inputs changed. Run Python again to refresh its variables."
                : "Run the Python code once to discover visual variables."}
            </p>
          ) : variables.map((variable) => {
            const name = String(variable.name);
            const binding = bindings[name] ?? {};
            const kind = effectiveKind(variable, binding);
            const role = binding.role ?? "value";
            const target = sequenceNames.has(binding.target) ? binding.target : "";
            const controlsDisabled = disabled || !binding.enabled;

            return (
              <div className="runtime-playground__binding" key={variable.id ?? name}>
                <label className="runtime-playground__binding-toggle">
                  <input
                    type="checkbox"
                    checked={Boolean(binding.enabled)}
                    disabled={disabled}
                    onChange={(event) => updateBinding(variable, { enabled: event.target.checked })}
                  />
                  <span>
                    <code title={name}>{name}</code>
                    <small>{inferredKind(variable)}</small>
                  </span>
                </label>

                <div className="runtime-playground__binding-controls">
                  <select
                    value={binding.kind ?? "auto"}
                    disabled={controlsDisabled}
                    aria-label={`${name} visual kind`}
                    onChange={(event) => updateBinding(variable, {
                      kind: event.target.value === "auto" ? null : event.target.value,
                    })}
                  >
                    {KIND_OPTIONS.map((option) => (
                      <option value={option.value} key={option.value}>{option.label}</option>
                    ))}
                  </select>

                  {kind === "sequence" && (
                    <select
                      value={binding.view ?? "cells"}
                      disabled={controlsDisabled}
                      aria-label={`${name} visual style`}
                      onChange={(event) => updateBinding(variable, { view: event.target.value })}
                    >
                      {SEQUENCE_VIEWS.map((view) => (
                        <option value={view.value} key={view.value}>{view.label}</option>
                      ))}
                    </select>
                  )}

                  {kind === "scalar" && (
                    <select
                      value={role}
                      disabled={controlsDisabled}
                      aria-label={`${name} visual role`}
                      onChange={(event) => updateBinding(variable, { role: event.target.value })}
                    >
                      <option value="value">Value</option>
                      <option value="pointer">Highlighter</option>
                    </select>
                  )}

                  {kind === "scalar" && role === "pointer" && (
                    <>
                      <select
                        value={binding.pointerMode ?? (variable.loopRole === "value" ? "value" : "index")}
                        disabled={controlsDisabled}
                        aria-label={`${name} highlighter matching mode`}
                        onChange={(event) => updateBinding(variable, { pointerMode: event.target.value })}
                      >
                        {POINTER_MODES.map((mode) => (
                          <option value={mode.value} key={mode.value}>{mode.label}</option>
                        ))}
                      </select>
                      <select
                        value={target}
                        disabled={controlsDisabled || sequenceVariables.length === 0}
                        aria-label={`${name} highlighter target`}
                        onChange={(event) => updateBinding(variable, { target: event.target.value })}
                      >
                        {sequenceVariables.length === 0 && <option value="">No sequence target</option>}
                        {sequenceVariables.map((candidate) => (
                          <option value={candidate.name} key={candidate.id ?? candidate.name}>
                            {candidate.name}
                          </option>
                        ))}
                      </select>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
