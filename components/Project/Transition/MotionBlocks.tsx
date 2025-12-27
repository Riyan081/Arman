"use client";
import React from "react";
import { motion } from "framer-motion";
import "./Transition.css";

const calculateRandomBlockDelay = (rowIndex: number, totalRows: number) => {
  const blockDelay = Math.random() * 0.5;
  const rowDelay = (totalRows - rowIndex - 1) * 0.05;
  return blockDelay + rowDelay;
};

export default function MotionBlocks({ mode = "in" }: { mode?: "in" | "out" }) {
  const totalRows = 10;
  const blocksPerRow = 11;

  const initialScale = mode === "in" ? 1 : 0;
  const animateScale = mode === "in" ? 0 : 0;
  const exitScale = mode === "in" ? 0 : 1;

  return (
    <div className={`blocks-container transition-${mode}`}>
      {Array.from({ length: totalRows }).map((_, rowIndex) => (
        <div className="row" key={rowIndex}>
          {Array.from({ length: blocksPerRow }).map((_, blockIndex) => (
            <motion.div
              key={blockIndex}
              className="block"
              initial={{ scaleY: initialScale }}
              animate={{ scaleY: animateScale }}
              exit={{ scaleY: exitScale }}
              transition={{
                duration: 1,
                ease: [0.22, 1, 0.36, 1],
                delay: calculateRandomBlockDelay(rowIndex, totalRows),
              }}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
