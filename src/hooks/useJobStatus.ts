import { useState, useCallback, useEffect } from "react";

export type JobStatus = "Not Applied" | "Applied" | "Rejected" | "Selected";

export const JOB_STATUSES: JobStatus[] = ["Not Applied", "Applied", "Rejected", "Selected"];

const STORAGE_KEY = "jobTrackerStatus";
const LOG_KEY = "jobTrackerStatusLog";

export interface StatusLogEntry {
  jobId: string;
  status: JobStatus;
  date: string; // ISO string
}

function loadStatuses(): Record<string, JobStatus> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function loadLog(): StatusLogEntry[] {
  try {
    const raw = localStorage.getItem(LOG_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function useJobStatus() {
  const [statuses, setStatuses] = useState<Record<string, JobStatus>>(loadStatuses);
  const [log, setLog] = useState<StatusLogEntry[]>(loadLog);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(statuses));
  }, [statuses]);

  useEffect(() => {
    localStorage.setItem(LOG_KEY, JSON.stringify(log));
  }, [log]);

  const getStatus = useCallback(
    (jobId: string): JobStatus => statuses[jobId] ?? "Not Applied",
    [statuses]
  );

  const setStatus = useCallback((jobId: string, status: JobStatus) => {
    setStatuses((prev) => ({ ...prev, [jobId]: status }));
    if (status !== "Not Applied") {
      setLog((prev) => [
        { jobId, status, date: new Date().toISOString() },
        ...prev.filter((e) => !(e.jobId === jobId && e.status === status)).slice(0, 49),
      ]);
    }
  }, []);

  return { statuses, getStatus, setStatus, log };
}
