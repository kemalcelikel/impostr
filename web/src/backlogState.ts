import type { BacklogTask } from "./BacklogPlanning";

export function isEditableStatus(status: BacklogTask["status"]): status is "-" | " " {
  return status === "-" || status === " ";
}

export function taskStatusLabel(status: BacklogTask["status"]): string {
  switch (status) {
    case "-":
      return "Draft";
    case " ":
      return "Ready";
    case "~":
      return "In progress · runner-managed";
    case "x":
      return "Complete · runner-managed";
    case "!":
      return "Blocked · runner-managed";
  }
}

export function suggestedTaskId(tasks: BacklogTask[]): string {
  const prefixes = new Set(
    tasks.map((task) => task.id.match(/^([A-Za-z][A-Za-z0-9_-]*)-\d+$/)?.[1]).filter(Boolean),
  );
  const prefix = prefixes.size === 1 ? [...prefixes][0]! : "TASK";
  const numbers = tasks
    .filter((task) => task.id.startsWith(`${prefix}-`))
    .map((task) => Number(task.id.slice(prefix.length + 1)))
    .filter(Number.isSafeInteger);
  let number = Math.max(0, ...numbers) + 1;
  if (!Number.isSafeInteger(number)) number = 1;
  while (
    tasks.some(
      (task) =>
        task.id.toLowerCase() === `${prefix}-${String(number).padStart(3, "0")}`.toLowerCase(),
    )
  )
    number += 1;
  return `${prefix}-${String(number).padStart(3, "0")}`;
}

export function hasDependencyLine(body: string): boolean {
  return body
    .split(/\r\n|\r|\n/)
    .some((line) => /^[ \t]*(?:\*\*)?Depends on:(?:\*\*)?[ \t]*/.test(line));
}

export function bodyWithDependencies(body: string, dependencies: string[]): string {
  const value = dependencies.length ? dependencies.join(", ") : "None";
  if (hasDependencyLine(body)) {
    return body.replace(
      /(^|[\r\n])([ \t]*(?:\*\*)?Depends on:(?:\*\*)?[ \t]*)[^\r\n]*/,
      `$1$2${value}`,
    );
  }
  return `**Depends on:** ${value}\n${body ? `\n${body}` : ""}`;
}
