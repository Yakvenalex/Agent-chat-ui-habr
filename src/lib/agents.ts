export interface AgentOption {
  /** Graph / assistant ID, как он зарегистрирован на LangGraph-сервере. */
  id: string;
  /** Человекочитаемое имя для интерфейса. */
  label: string;
  /** Короткое описание архитектурного подхода. */
  description: string;
}

/**
 * Опциональные «красивые» подписи для известных графов. Если ID нет в этом
 * словаре — подпись соберётся из самого ID.
 */
const AGENT_META: Record<string, { label: string; description: string }> = {
  agent: {
    label: "Генералист",
    description: "Универсальный агент на все случаи",
  },
  router_agent: {
    label: "Диспетчер",
    description: "Мультиагент: маршрутизирует запрос",
  },
  chef_agent: {
    label: "Шеф-эксперт",
    description: "Узкий специалист в своей области",
  },
};

/** "router_agent" → "Router Agent" — запасной вариант подписи. */
function prettifyId(id: string): string {
  return id
    .replace(/[_-]+/g, " ")
    .trim()
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

/**
 * Список ID агентов из NEXT_PUBLIC_ASSISTANT_IDS (через запятую) с откатом
 * на одиночный NEXT_PUBLIC_ASSISTANT_ID или "agent".
 */
function parseAgentIds(): string[] {
  const ids = (process.env.NEXT_PUBLIC_ASSISTANT_IDS ?? "")
    .split(",")
    .map((value) => value.trim())
    .filter(Boolean);

  if (ids.length > 0) return ids;

  const single = process.env.NEXT_PUBLIC_ASSISTANT_ID?.trim();
  return [single || "agent"];
}

/** Доступные для выбора агенты, собранные из переменных окружения. */
export const AGENTS: AgentOption[] = parseAgentIds().map((id) => ({
  id,
  label: AGENT_META[id]?.label ?? prettifyId(id),
  description: AGENT_META[id]?.description ?? "",
}));

export const DEFAULT_AGENT_ID = AGENTS[0].id;

/** Находит агента по ID с откатом на первого в списке. */
export function getAgentById(id: string | null | undefined): AgentOption {
  return AGENTS.find((agent) => agent.id === id) ?? AGENTS[0];
}
