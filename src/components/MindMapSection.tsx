import { useState } from "react";
import type { MindMapNode } from "../data/lectureData";

function MindNode({ node, depth = 0 }: { node: MindMapNode; depth?: number }) {
  const [open, setOpen] = useState(depth < 2);
  const hasChildren = node.children && node.children.length > 0;

  const depthColors = [
    "bg-primary text-primary-foreground font-bold text-base rounded-xl",
    "bg-primary/10 text-primary font-semibold text-sm rounded-lg border border-primary/20",
    "bg-secondary text-foreground font-medium text-sm rounded-lg",
    "bg-muted text-foreground text-sm rounded-md",
    "text-foreground/85 text-xs rounded",
  ];
  const colorClass = depthColors[Math.min(depth, depthColors.length - 1)];

  return (
    <div className={depth > 0 ? "ml-4 mt-1.5" : "mt-0"}>
      <div
        className={`mind-map-item flex items-start gap-2 px-3 py-2 cursor-pointer ${colorClass} ${hasChildren ? "hover:opacity-90" : ""}`}
        onClick={() => hasChildren && setOpen(o => !o)}
      >
        {hasChildren && (
          <span className="flex-shrink-0 w-4 h-4 flex items-center justify-center text-xs font-bold mt-0.5">
            {open ? "▼" : "▶"}
          </span>
        )}
        {!hasChildren && depth > 0 && (
          <span className="flex-shrink-0 w-4 h-4 flex items-center justify-center text-xs mt-0.5">•</span>
        )}
        <div className="flex-1 min-w-0">
          <div>{node.label}</div>
          <div className="arabic-text text-[13px] font-medium leading-relaxed opacity-90 mt-0.5">{node.arabic}</div>
        </div>
      </div>

      {hasChildren && open && (
        <div className={`border-l-2 ${depth === 0 ? "border-primary/30" : "border-border"} ml-3 pl-1`}>
          {node.children!.map((child, i) => (
            <MindNode key={i} node={child} depth={depth + 1} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function MindMapSection({ nodes }: { nodes: MindMapNode[] }) {
  return (
    <div className="space-y-3">
      <div className="bg-primary/5 rounded-xl p-3 mb-4 text-sm text-primary font-medium border border-primary/20">
        <span className="arabic-text block text-base font-extrabold">💡 انقر لتوسيع أو طي أي قسم. تظهر الترجمة العربية أسفل كل مصطلح.</span>
        <span className="block text-xs mt-1 text-muted-foreground">Click any section to expand or collapse. Arabic translations shown below each term.</span>
      </div>
      {nodes.map((node, i) => (
        <MindNode key={i} node={node} depth={0} />
      ))}
    </div>
  );
}
