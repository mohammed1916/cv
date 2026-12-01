import { pageWindow } from '../model.js';
// Versioned family: preserves the legacy props, data roles and accessibility contract.
import { motion as adoptedMotion } from "framer-motion";
import { useAdoptedView } from "../adoption.js";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import "../../shared/MatrixGrid.css";
export default function MatrixGrid({
  matrix = [],
  label = "Matrix",
  activeCell = null,
  foundCell = null,
  activeFlatIndex = null,
  rangeStart = null,
  rangeEnd = null,
  highlightedCells = [],
  dimmedCells = [],
  showCoordinates = true,
  showFlatIndices = false,
  showRowLabels = true,
  showColumnLabels = true,
  cellWidth = 58,
  cellHeight = 54,
  tone = "main",
  className = ""
}) {
  const v2 = useAdoptedView("MatrixGrid", true);
  const [selectedRow,setSelectedRow]=useState(null), [selectedColumn,setSelectedColumn]=useState(null);
  const rows = matrix.length;
  const cols = matrix[0]?.length ?? 0;
  const focusRow=activeCell?.row ?? (Number.isInteger(activeFlatIndex)?Math.floor(activeFlatIndex/Math.max(1,cols)):0);
  const focusColumn=activeCell?.col ?? (Number.isInteger(activeFlatIndex)?activeFlatIndex%Math.max(1,cols):0);
  const rowWindow=pageWindow(rows,focusRow,selectedRow,12), columnWindow=pageWindow(cols,focusColumn,selectedColumn,12);
  const highlightedSet = useMemo(() => new Set(highlightedCells.map(({
    row,
    col
  }) => `${row}:${col}`)), [highlightedCells]);
  const dimmedSet = useMemo(() => new Set(dimmedCells.map(({
    row,
    col
  }) => `${row}:${col}`)), [dimmedCells]);
  if (!rows || !cols) {
    return <div {...v2.attributes} className={`matrix-grid matrix-grid--${tone} ${className}`.trim()}>
        <div className="matrix-grid__empty">Empty matrix</div>
      </div>;
  }
  return <div {...v2.attributes} className={`matrix-grid matrix-grid--${tone} ${className}`.trim()} role="region" aria-label={label}>
      <div className="matrix-grid__scroll">
        <div className="matrix-grid__layout" style={{
        gridTemplateColumns: `${showRowLabels ? "34px " : ""}repeat(${columnWindow.end-columnWindow.start}, ${cellWidth}px)`
      }}>
          {showColumnLabels && <>
              {showRowLabels && <div className="matrix-grid__corner">r\c</div>}

              {Array.from({
            length: columnWindow.end-columnWindow.start
          }, (_, offset) => <adoptedMotion.div key={`col-${columnWindow.start+offset}`} className="matrix-grid__axis-label matrix-grid__axis-label--column" initial={false} layout={v2.motion.enabled ? "position" : false} transition={v2.motion.transition}>
                  {columnWindow.start+offset}
                </adoptedMotion.div>)}
            </>}

          {matrix.slice(rowWindow.start,rowWindow.end).map((row, offset) => <MatrixRow key={`row-${rowWindow.start+offset}`} row={row.slice(columnWindow.start,columnWindow.end)} columnOffset={columnWindow.start} rowIndex={rowWindow.start+offset} cols={cols} showRowLabels={showRowLabels} showCoordinates={showCoordinates} showFlatIndices={showFlatIndices} activeCell={activeCell} foundCell={foundCell} activeFlatIndex={activeFlatIndex} rangeStart={rangeStart} rangeEnd={rangeEnd} highlightedSet={highlightedSet} dimmedSet={dimmedSet} cellWidth={cellWidth} cellHeight={cellHeight} />)}
        </div>
      </div>
    {(rows>12||cols>12)&&<nav aria-label={`${label} pages`}><p>Rows {rowWindow.start}–{rowWindow.end-1} of {rows}; columns {columnWindow.start}–{columnWindow.end-1} of {cols}. Coordinates remain global.</p><button disabled={!rowWindow.page} onClick={()=>setSelectedRow(rowWindow.page-1)}>Previous rows</button><button disabled={rowWindow.page===rowWindow.last} onClick={()=>setSelectedRow(rowWindow.page+1)}>Next rows</button><button disabled={!columnWindow.page} onClick={()=>setSelectedColumn(columnWindow.page-1)}>Previous columns</button><button disabled={columnWindow.page===columnWindow.last} onClick={()=>setSelectedColumn(columnWindow.page+1)}>Next columns</button><button onClick={()=>{setSelectedRow(null);setSelectedColumn(null)}}>Follow active cell</button></nav>}
    </div>;
}
function MatrixRow({
  row,
  columnOffset=0,
  rowIndex,
  cols,
  showRowLabels,
  showCoordinates,
  showFlatIndices,
  activeCell,
  foundCell,
  activeFlatIndex,
  rangeStart,
  rangeEnd,
  highlightedSet,
  dimmedSet,
  cellWidth,
  cellHeight
}) {
  const v2 = useAdoptedView("MatrixGrid", false);
  return <>
      {showRowLabels && <div className="matrix-grid__axis-label matrix-grid__axis-label--row">
          {rowIndex}
        </div>}

      {row.map((value, offset) => {
      const colIndex=columnOffset+offset;
      const flatIndex = rowIndex * cols + colIndex;
      const key = `${rowIndex}:${colIndex}`;
      const isActive = activeCell?.row === rowIndex && activeCell?.col === colIndex;
      const isFound = foundCell?.row === rowIndex && foundCell?.col === colIndex;
      const isFlatActive = activeFlatIndex === flatIndex;
      const hasRange = rangeStart !== null && rangeStart !== undefined && rangeEnd !== null && rangeEnd !== undefined;
      const isInRange = !hasRange || flatIndex >= rangeStart && flatIndex <= rangeEnd;
      const isHighlighted = highlightedSet.has(key);
      const isExplicitlyDimmed = dimmedSet.has(key);
      const classes = ["matrix-grid__cell", isActive || isFlatActive ? "is-active" : "", isFound ? "is-found" : "", isHighlighted ? "is-highlighted" : "", hasRange && isInRange ? "is-in-range" : "", hasRange && !isInRange ? "is-out-of-range" : "", isExplicitlyDimmed ? "is-dimmed" : ""].filter(Boolean).join(" ");
      return <motion.div key={key} className={classes} data-chat-selectable data-row={rowIndex} data-column={colIndex} data-chat-label={`Matrix cell [${rowIndex}, ${colIndex}]: ${value}`} style={{
        width: cellWidth,
        height: cellHeight
      }} initial={false} animate={{
        scale: isActive || isFlatActive || isFound ? 1.08 : 1,
        y: isActive || isFlatActive || isFound ? -4 : 0
      }} transition={v2.motion.transition}>
            <span className="matrix-grid__value">{String(value)}</span>

            <div className="matrix-grid__meta">
              {showCoordinates && <span className="matrix-grid__coordinate">
                  [{rowIndex},{colIndex}]
                </span>}

              {showFlatIndices && <span className="matrix-grid__flat">#{flatIndex}</span>}
            </div>

            {(isActive || isFlatActive) && !isFound && <span className="matrix-grid__active-marker">mid</span>}

            {isFound && <span className="matrix-grid__found-marker">✓</span>}
          </motion.div>;
    })}
    </>;
}
