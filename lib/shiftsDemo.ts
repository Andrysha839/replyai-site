// KADEX Shifts: демо на вигаданому закладі TEST. Дані лише в памʼяті браузера, нічого не зберігається.
import type { WorkerView } from "./shifts";
import { mondayOf } from "./shiftsI18n";

const wk = () => mondayOf(new Date());
export const DEMO_OWNER = {
  name: "Pizzeria TEST",
  demo: true,
  employees: [
    { id: "d1", name: "Anna (TEST)", token: "demo" },
    { id: "d2", name: "Marco (TEST)", token: "demo" },
    { id: "d3", name: "Luca (TEST)", token: "demo" },
  ],
  weeks: {
    [wk()]: {
      d1: ["18-23", "18-23", "OFF", "18-23", "18-24", "12-24", "OFF"],
      d2: ["OFF", "18-23", "18-23", "18-23", "", "12-24", "12-23"],
      d3: ["", "", "18-23", "OFF", "18-24", "18-24", "12-23"],
    },
  } as Record<string, Record<string, string[]>>,
};
export const DEMO_WORKER: WorkerView = { venue: "Pizzeria TEST", name: "Anna (TEST)", weeks: { [wk()]: DEMO_OWNER.weeks[wk()].d1 } };
