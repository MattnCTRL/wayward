"use client";

import { useState } from "react";
import { branches } from "@/app/data/branches";
import { useTrip } from "@/app/components/TripContext";
import type { Branch, BranchOption } from "@/app/types";

function OptionCard({
  branch,
  option,
  active,
  onApply,
}: {
  branch: Branch;
  option: BranchOption;
  active: boolean;
  onApply: () => void;
}) {
  const s = option.stats;
  return (
    <div
      className={`flex flex-col rounded-lg border p-3 ${
        active ? "border-sky-400 bg-sky-50/50" : "border-slate-200 bg-white"
      }`}
    >
      <div className="mb-1 flex items-center justify-between gap-2">
        <h4 className="font-semibold text-slate-800">{option.label}</h4>
        {active ? (
          <span className="rounded bg-sky-600 px-2 py-0.5 text-[10px] font-bold uppercase text-white">
            current path
          </span>
        ) : (
          <button
            onClick={onApply}
            className="rounded bg-slate-800 px-2.5 py-1 text-xs font-semibold text-white hover:bg-slate-700"
          >
            Use this route
          </button>
        )}
      </div>
      <p className="mb-2 text-xs text-slate-500">{option.summary}</p>

      <div className="mb-2 grid grid-cols-3 gap-1.5 text-center sm:grid-cols-6">
        <Stat v={`${s.miles}`} l="miles" />
        <Stat v={`${s.drivingDays}`} l="days" />
        <Stat v={`${s.pfDays}`} l="PF days" />
        <Stat v={`${s.noPfDays}`} l="no-PF" warn={s.noPfDays > 0} />
        <Stat v={s.typicalJulyHighF.split(" ")[0]} l="July °F" />
        <Stat v={s.overnightEase} l="parking" />
      </div>
      <p className="mb-2 text-[11px] leading-4 text-slate-500">
        <b className="text-slate-600">Terrain:</b> {s.terrain}
      </p>

      <div className="grid flex-1 gap-2 sm:grid-cols-2">
        <ul className="space-y-1 text-[11px] leading-4">
          {option.pros.map((p, i) => (
            <li key={i} className="flex gap-1 text-emerald-800">
              <span className="shrink-0">✓</span>
              {p}
            </li>
          ))}
        </ul>
        <ul className="space-y-1 text-[11px] leading-4">
          {option.cons.map((c, i) => (
            <li key={i} className="flex gap-1 text-rose-700">
              <span className="shrink-0">✗</span>
              {c}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Stat({ v, l, warn }: { v: string; l: string; warn?: boolean }) {
  return (
    <div className={`rounded px-1 py-1 ${warn ? "bg-amber-50" : "bg-slate-50"}`}>
      <div
        className={`truncate text-sm font-bold ${warn ? "text-amber-700" : "text-slate-700"}`}
      >
        {v}
      </div>
      <div className="text-[9px] uppercase tracking-wide text-slate-400">{l}</div>
    </div>
  );
}

export default function BranchPicker({ onClose }: { onClose: () => void }) {
  const { trip, applyBranch } = useTrip();
  const [open, setOpen] = useState<string | null>(branches[0]?.id ?? null);

  function handleApply(branch: Branch, option: BranchOption) {
    const activeId = trip.branchChoices?.[branch.id] ?? branch.options[0]?.id;
    if (option.id === activeId) return;
    if (
      !confirm(
        `Switch "${branch.title}" to "${option.label}"?\n\nThis replaces the stops between ${branch.fromPrefix} and ${branch.toPrefix} (any edits or via points inside that span are discarded).`,
      )
    )
      return;
    const res = applyBranch(branch, option);
    if (!res.ok) alert(res.error);
  }

  return (
    <div
      className="fixed inset-0 z-[1000] flex items-end justify-center bg-slate-900/50 p-0 sm:items-center sm:p-6"
      onClick={onClose}
    >
      <div
        className="flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-2xl bg-slate-50 shadow-2xl sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3">
          <div>
            <h2 className="font-bold text-slate-800">🛣 Route options</h2>
            <p className="text-xs text-slate-400">
              Four milestone decisions — compare and switch paths. Researched for
              July, T1N Sprinter, dog aboard, free parking only.
            </p>
          </div>
          <button
            onClick={onClose}
            className="rounded-full px-2.5 py-1 text-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          >
            ✕
          </button>
        </div>

        <div className="thin-scroll min-h-0 flex-1 space-y-3 overflow-y-auto p-3">
          {branches.length === 0 && (
            <p className="p-6 text-center text-sm text-slate-400">
              No route alternatives loaded.
            </p>
          )}
          {branches.map((b) => {
            const activeId = trip.branchChoices?.[b.id] ?? b.options[0]?.id;
            const expanded = open === b.id;
            return (
              <div
                key={b.id}
                className="overflow-hidden rounded-xl border border-slate-200 bg-white"
              >
                <button
                  onClick={() => setOpen(expanded ? null : b.id)}
                  className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left"
                >
                  <div>
                    <h3 className="text-sm font-bold text-slate-800">{b.title}</h3>
                    <p className="text-xs text-slate-500">{b.question}</p>
                  </div>
                  <span className="text-slate-400">{expanded ? "▾" : "▸"}</span>
                </button>
                {expanded && (
                  <div className="space-y-3 border-t border-slate-100 p-3">
                    <div className="grid gap-3 lg:grid-cols-2">
                      {b.options.map((o) => (
                        <OptionCard
                          key={o.id}
                          branch={b}
                          option={o}
                          active={o.id === activeId}
                          onApply={() => handleApply(b, o)}
                        />
                      ))}
                    </div>
                    <div className="rounded-lg border border-violet-200 bg-violet-50 p-3 text-xs leading-5 text-slate-700">
                      <b className="text-violet-800">🧠 Recommendation: </b>
                      {b.recommendation}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
