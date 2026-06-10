import { useState } from "react";
import { useQueryState } from "nuqs";
import { Bot, Check, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { AGENTS, DEFAULT_AGENT_ID, getAgentById } from "@/lib/agents";

export function AgentSwitcher() {
  const [open, setOpen] = useState(false);
  const [assistantId, setAssistantId] = useQueryState("assistantId");
  const [, setThreadId] = useQueryState("threadId");

  const currentId =
    assistantId || process.env.NEXT_PUBLIC_ASSISTANT_ID || DEFAULT_AGENT_ID;
  const current = getAgentById(currentId);

  const handleSelect = async (id: string) => {
    setOpen(false);
    if (id === currentId) return;
    // Чаты привязаны к конкретному агенту — уходим с текущего треда,
    // затем переключаем агента (список тредов перезагрузится сам).
    await setThreadId(null);
    setAssistantId(id);
  };

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
      >
        <Bot className="size-4 text-gray-500" />
        <span>{current.label}</span>
        <ChevronDown
          className={cn(
            "size-4 text-gray-400 transition-transform",
            open && "rotate-180",
          )}
        />
      </button>

      {open && (
        <>
          {/* Клик вне меню закрывает его */}
          <div
            className="fixed inset-0 z-10"
            onClick={() => setOpen(false)}
          />
          <div className="absolute left-0 z-20 mt-2 w-64 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-lg">
            {AGENTS.map((agent) => {
              const active = agent.id === currentId;
              return (
                <button
                  key={agent.id}
                  type="button"
                  onClick={() => handleSelect(agent.id)}
                  className={cn(
                    "flex w-full items-center justify-between gap-3 px-3 py-2.5 text-left transition-colors hover:bg-gray-50",
                    active && "bg-gray-50",
                  )}
                >
                  <div className="flex flex-col">
                    <span className="text-sm font-medium text-gray-800">
                      {agent.label}
                    </span>
                    {agent.description && (
                      <span className="text-xs text-gray-500">
                        {agent.description}
                      </span>
                    )}
                  </div>
                  {active && <Check className="size-4 text-emerald-500" />}
                </button>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
