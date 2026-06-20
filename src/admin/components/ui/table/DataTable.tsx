"use client";
import React, { useEffect, useRef, useState } from "react";

export interface Column<T> {
  key: string;
  label: string;
  skeleton?: "avatar" | "badge" | "text";
  render?: (row: T) => React.ReactNode;
}

export interface RowAction<T> {
  label: string;
  icon?: React.ReactNode;
  danger?: boolean;
  onClick: (row: T) => void;
}

interface Props<T extends { _id?: string }> {
  columns: Column<T>[];
  data: T[];
  actions?: RowAction<T>[];
  loading?: boolean;
  emptyMessage?: string;
}

const DROPDOWN_HEIGHT = 148; // approximate height of 3-item menu

function ThreeDotMenu<T>({ row, actions }: { row: T; actions: RowAction<T>[] }) {
  const [open, setOpen]     = useState(false);
  const [style, setStyle]   = useState<React.CSSProperties>({});
  const btnRef  = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      const t = e.target as Node;
      const inBtn  = btnRef.current?.contains(t);
      const inMenu = menuRef.current?.contains(t);
      if (!inBtn && !inMenu) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open]);

  const handleOpen = () => {
    if (!btnRef.current) return;
    const rect  = btnRef.current.getBoundingClientRect();
    const right = window.innerWidth - rect.right;
    const spaceBelow = window.innerHeight - rect.bottom;

    if (spaceBelow < DROPDOWN_HEIGHT) {
      // Flip upward
      setStyle({ position: "fixed", bottom: window.innerHeight - rect.top + 4, right, zIndex: 9999 });
    } else {
      setStyle({ position: "fixed", top: rect.bottom + 4, right, zIndex: 9999 });
    }
    setOpen((p) => !p);
  };

  return (
    <>
      <button
        ref={btnRef}
        onClick={handleOpen}
        style={{ all: "unset", display: "flex", alignItems: "center", justifyContent: "center", width: 32, height: 32, borderRadius: 8, cursor: "pointer", color: "#9ca3af" }}
        onMouseEnter={(e) => (e.currentTarget.style.background = "#f3f4f6")}
        onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
          <circle cx="12" cy="5" r="1.8" />
          <circle cx="12" cy="12" r="1.8" />
          <circle cx="12" cy="19" r="1.8" />
        </svg>
      </button>

      {open && (
        <div
          ref={menuRef}
          style={style}
          className="min-w-44 rounded-2xl border border-gray-100 bg-white p-1.5 shadow-xl shadow-gray-200/60"
        >
          {actions.map((action, i) => (
            <button
              key={i}
              onClick={() => { setOpen(false); action.onClick(row); }}
              className={`flex w-full items-center gap-2.5 rounded-[10px] border-0 bg-transparent px-3.5 py-2.5 text-left text-sm font-medium outline-none transition-colors cursor-pointer ${
                action.danger
                  ? "text-red-500 hover:bg-red-50"
                  : "text-gray-700 hover:bg-gray-50"
              }`}
            >
              <span className={`flex shrink-0 ${action.danger ? "text-red-400" : "text-gray-400"}`}>
                {action.icon}
              </span>
              {action.label}
            </button>
          ))}
        </div>
      )}
    </>
  );
}

export function DataTable<T extends { _id?: string }>({
  columns, data, actions = [], loading = false, emptyMessage = "No records found",
}: Props<T>) {
  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full min-w-120 text-left">
        <thead>
          <tr className="border-b border-gray-100">
            {columns.map((col) => (
              <th key={col.key} className="whitespace-nowrap px-4 py-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
                {col.label}
              </th>
            ))}
            {actions.length > 0 && <th className="px-4 py-3 w-12" />}
          </tr>
        </thead>
        <tbody>
          {loading ? (
            Array.from({ length: 5 }).map((_, i) => (
              <tr key={i} className="border-b border-gray-50">
                {columns.map((col) => (
                  <td key={col.key} className="px-4 py-4">
                    {col.skeleton === "avatar" ? (
                      <div className="h-9 w-9 rounded-full bg-gray-100 animate-pulse" />
                    ) : col.skeleton === "badge" ? (
                      <div className="h-5 w-16 rounded-full bg-gray-100 animate-pulse" />
                    ) : (
                      <div className="h-4 rounded-lg bg-gray-100 animate-pulse" style={{ width: `${55 + (i * 17 + col.key.length * 11) % 30}%` }} />
                    )}
                  </td>
                ))}
                {actions.length > 0 && (
                  <td className="px-4 py-4 w-12">
                    <div className="h-7 w-7 rounded-lg bg-gray-100 animate-pulse ml-auto" />
                  </td>
                )}
              </tr>
            ))
          ) : data.length === 0 ? (
            <tr>
              <td colSpan={columns.length + (actions.length > 0 ? 1 : 0)} className="py-12 text-center text-sm text-gray-400">
                {emptyMessage}
              </td>
            </tr>
          ) : (
            data.map((row, i) => (
              <tr key={(row._id ?? i)} className="border-b border-gray-50 hover:bg-gray-50/60 transition-colors">
                {columns.map((col) => (
                  <td key={col.key} className="px-4 py-3.5 text-sm text-gray-700">
                    {col.render ? col.render(row) : String((row as Record<string, unknown>)[col.key] ?? "")}
                  </td>
                ))}
                {actions.length > 0 && (
                  <td className="px-4 py-3.5">
                    <div className="flex justify-end">
                      <ThreeDotMenu row={row} actions={actions} />
                    </div>
                  </td>
                )}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
