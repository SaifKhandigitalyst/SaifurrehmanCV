"use client";

import { useCallback, useEffect, useState } from "react";
import { Download, Lock, LogOut, RefreshCw, Search } from "lucide-react";

interface LeadRow {
  id: number;
  name: string;
  whatsapp: string;
  service: string;
  price: string;
  source_page: string;
  details: string;
  channel: string;
  status: string;
  notes: string;
  created_at: string;
  updated_at: string;
}

const STATUS_OPTIONS = [
  "New",
  "Contacted",
  "Paid",
  "In Progress",
  "Delivered",
] as const;

const STATUS_STYLES: Record<string, string> = {
  New: "bg-[#eff6ff] text-[#1d4ed8] border-[#bfdbfe]",
  Contacted: "bg-[#fefce8] text-[#a16207] border-[#fde68a]",
  Paid: "bg-[#f5f3ff] text-[#5b21b6] border-[#ddd6fe]",
  "In Progress": "bg-[#fff7ed] text-[#c2410c] border-[#fed7aa]",
  Delivered: "bg-[#f0fdf4] text-[#15803d] border-[#bbf7d0]",
};

export default function AdminDashboardPage() {
  const [authChecked, setAuthChecked] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);
  const [loggingIn, setLoggingIn] = useState(false);

  const [leads, setLeads] = useState<LeadRow[]>([]);
  const [loadingLeads, setLoadingLeads] = useState(false);
  const [statusFilter, setStatusFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [savingId, setSavingId] = useState<number | null>(null);
  const [noteDrafts, setNoteDrafts] = useState<Record<number, string>>({});

  const fetchLeads = useCallback(async () => {
    setLoadingLeads(true);
    try {
      const params = new URLSearchParams();
      if (statusFilter !== "All") params.set("status", statusFilter);
      if (search.trim()) params.set("q", search.trim());
      if (fromDate) params.set("from", fromDate);
      if (toDate) params.set("to", toDate);

      const res = await fetch(`/api/admin/leads?${params.toString()}`);
      if (res.status === 401) {
        setAuthenticated(false);
        return;
      }
      const data = (await res.json()) as { ok?: boolean; leads?: LeadRow[] };
      if (data.ok && data.leads) {
        setLeads(data.leads);
        const drafts: Record<number, string> = {};
        for (const l of data.leads) {
          drafts[l.id] = l.notes || "";
        }
        setNoteDrafts(drafts);
      }
    } finally {
      setLoadingLeads(false);
    }
  }, [statusFilter, search, fromDate, toDate]);

  useEffect(() => {
    fetch("/api/admin/login")
      .then((r) => r.json())
      .then((d: { authenticated?: boolean }) => {
        setAuthenticated(Boolean(d.authenticated));
      })
      .catch(() => setAuthenticated(false))
      .finally(() => setAuthChecked(true));
  }, []);

  useEffect(() => {
    if (!authenticated) return;
    let active = true;
    const params = new URLSearchParams();
    if (statusFilter !== "All") params.set("status", statusFilter);
    if (search.trim()) params.set("q", search.trim());
    if (fromDate) params.set("from", fromDate);
    if (toDate) params.set("to", toDate);

    fetch(`/api/admin/leads?${params.toString()}`)
      .then(async (res) => {
        if (!active) return;
        if (res.status === 401) {
          setAuthenticated(false);
          return;
        }
        const data = (await res.json()) as { ok?: boolean; leads?: LeadRow[] };
        if (data.ok && data.leads) {
          setLeads(data.leads);
          const drafts: Record<number, string> = {};
          for (const l of data.leads) {
            drafts[l.id] = l.notes || "";
          }
          setNoteDrafts(drafts);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoadingLeads(false);
      });

    return () => {
      active = false;
    };
  }, [authenticated, statusFilter, search, fromDate, toDate]);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setAuthError(null);
    setLoggingIn(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setAuthError(data.error || "Login failed.");
      } else {
        setAuthenticated(true);
        setPassword("");
      }
    } catch {
      setAuthError("Could not reach /api/admin/login (deploy with Cloudflare D1).");
    } finally {
      setLoggingIn(false);
    }
  }

  async function handleLogout() {
    await fetch("/api/admin/login", { method: "DELETE" });
    setAuthenticated(false);
    setLeads([]);
  }

  async function updateLead(id: number, patch: { status?: string; notes?: string }) {
    setSavingId(id);
    try {
      const res = await fetch("/api/admin/leads", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, ...patch }),
      });
      if (res.ok) {
        setLeads((prev) =>
          prev.map((row) => (row.id === id ? { ...row, ...patch } : row))
        );
      }
    } finally {
      setSavingId(null);
    }
  }

  function exportCsvUrl() {
    const params = new URLSearchParams();
    params.set("format", "csv");
    if (statusFilter !== "All") params.set("status", statusFilter);
    if (search.trim()) params.set("q", search.trim());
    if (fromDate) params.set("from", fromDate);
    if (toDate) params.set("to", toDate);
    return `/api/admin/leads?${params.toString()}`;
  }

  if (!authChecked) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#faf9f6] p-4">
        <p className="text-sm font-medium text-[#4b5563]">Checking session...</p>
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#faf9f6] p-4">
        <div className="w-full max-w-md rounded-2xl border border-[#e2e8f0] bg-white p-6 shadow-sm sm:p-8">
          <div className="flex items-center gap-2.5 text-[#0b1f3a]">
            <Lock className="h-5 w-5 text-[#614ce1]" aria-hidden="true" />
            <h1 className="text-xl font-extrabold">saifurrehman.cv Admin</h1>
          </div>
          <p className="mt-2 text-sm text-[#4b5563]">
            Protected leads dashboard. Enter your admin password configured in
            Cloudflare Pages secrets.
          </p>
          <form onSubmit={handleLogin} className="mt-5 space-y-4">
            <div>
              <label
                htmlFor="admin-password"
                className="block text-sm font-semibold text-[#0b1f3a]"
              >
                Admin Password
              </label>
              <input
                id="admin-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-[#cbd5e1] px-3.5 py-2.5 text-sm text-[#111827]"
                placeholder="Enter password"
              />
            </div>
            {authError && (
              <p className="rounded-lg border border-[#fecaca] bg-[#fef2f2] px-3 py-2 text-xs font-medium text-[#991b1b]">
                {authError}
              </p>
            )}
            <button
              type="submit"
              disabled={loggingIn}
              className="w-full rounded-lg bg-[#614ce1] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#4f3cc9] disabled:opacity-60"
            >
              {loggingIn ? "Signing in..." : "Sign In"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  const counts = {
    total: leads.length,
    newCount: leads.filter((l) => l.status === "New").length,
    inProgress: leads.filter((l) => l.status === "In Progress").length,
    delivered: leads.filter((l) => l.status === "Delivered").length,
  };

  return (
    <div className="min-h-screen bg-[#faf9f6] px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Top Bar */}
        <div className="flex flex-col gap-4 rounded-2xl border border-[#e2e8f0] bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-xl font-extrabold text-[#0b1f3a] sm:text-2xl">
              Leads Pipeline — saifurrehman.cv
            </h1>
            <p className="text-xs text-[#4b5563]">
              Track form orders &amp; WhatsApp inquiries (New → Contacted → Paid
              → In Progress → Delivered)
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={fetchLeads}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#cbd5e1] bg-white px-3.5 py-2 text-xs font-semibold text-[#0b1f3a] hover:bg-[#faf9f6]"
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Refresh</span>
            </button>
            <a
              href={exportCsvUrl()}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0b1f3a] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#163154]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Export CSV</span>
            </a>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#fecaca] bg-[#fef2f2] px-3.5 py-2 text-xs font-semibold text-[#991b1b] hover:bg-[#fee2e2]"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Logout</span>
            </button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          <div className="rounded-xl border border-[#e2e8f0] bg-white p-4">
            <p className="text-xs font-semibold text-[#4b5563]">Showing Leads</p>
            <p className="mt-1 text-2xl font-extrabold text-[#0b1f3a]">
              {counts.total}
            </p>
          </div>
          <div className="rounded-xl border border-[#e2e8f0] bg-white p-4">
            <p className="text-xs font-semibold text-[#4b5563]">New</p>
            <p className="mt-1 text-2xl font-extrabold text-[#1d4ed8]">
              {counts.newCount}
            </p>
          </div>
          <div className="rounded-xl border border-[#e2e8f0] bg-white p-4">
            <p className="text-xs font-semibold text-[#4b5563]">In Progress</p>
            <p className="mt-1 text-2xl font-extrabold text-[#c2410c]">
              {counts.inProgress}
            </p>
          </div>
          <div className="rounded-xl border border-[#e2e8f0] bg-white p-4">
            <p className="text-xs font-semibold text-[#4b5563]">Delivered</p>
            <p className="mt-1 text-2xl font-extrabold text-[#15803d]">
              {counts.delivered}
            </p>
          </div>
        </div>

        {/* Filters */}
        <div className="grid gap-3 rounded-2xl border border-[#e2e8f0] bg-white p-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-[#94a3b8]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, WhatsApp, service..."
              aria-label="Search leads"
              className="w-full rounded-lg border border-[#cbd5e1] py-2 pl-9 pr-3 text-sm"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="Filter by status"
            className="rounded-lg border border-[#cbd5e1] bg-white px-3 py-2 text-sm"
          >
            <option value="All">All Statuses</option>
            {STATUS_OPTIONS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          <input
            type="date"
            value={fromDate}
            onChange={(e) => setFromDate(e.target.value)}
            aria-label="From date"
            className="rounded-lg border border-[#cbd5e1] px-3 py-2 text-sm"
          />
          <input
            type="date"
            value={toDate}
            onChange={(e) => setToDate(e.target.value)}
            aria-label="To date"
            className="rounded-lg border border-[#cbd5e1] px-3 py-2 text-sm"
          />
        </div>

        {/* Leads Table */}
        <div className="overflow-x-auto rounded-2xl border border-[#e2e8f0] bg-white">
          {loadingLeads ? (
            <p className="p-6 text-sm text-[#4b5563]">Loading leads...</p>
          ) : leads.length === 0 ? (
            <p className="p-6 text-sm text-[#4b5563]">
              No leads found for the current filters.
            </p>
          ) : (
            <table className="w-full min-w-[900px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#e2e8f0] bg-[#faf9f6] text-xs font-bold uppercase tracking-wider text-[#4b5563]">
                  <th className="px-4 py-3">Date</th>
                  <th className="px-4 py-3">Name &amp; WhatsApp</th>
                  <th className="px-4 py-3">Service &amp; Price</th>
                  <th className="px-4 py-3">Source</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e2e8f0]">
                {leads.map((lead) => (
                  <tr key={lead.id} className="align-top hover:bg-[#faf9f6]">
                    <td className="px-4 py-3 whitespace-nowrap text-xs text-[#4b5563]">
                      {lead.created_at.slice(0, 10)}
                      <div className="text-[11px] text-[#94a3b8]">
                        {lead.channel}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="font-bold text-[#0b1f3a]">{lead.name}</div>
                      <div className="text-xs font-medium text-[#15803d]">
                        {lead.whatsapp}
                      </div>
                      {lead.details && (
                        <p className="mt-1 max-w-xs text-xs text-[#4b5563]">
                          {lead.details}
                        </p>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <div className="font-semibold text-[#0b1f3a]">
                        {lead.service}
                      </div>
                      <div className="text-xs font-bold text-[#614ce1]">
                        {lead.price}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-xs text-[#4b5563]">
                      {lead.source_page}
                    </td>
                    <td className="px-4 py-3">
                      <select
                        value={lead.status}
                        disabled={savingId === lead.id}
                        onChange={(e) =>
                          updateLead(lead.id, { status: e.target.value })
                        }
                        aria-label={`Status for ${lead.name}`}
                        className={`rounded-lg border px-2.5 py-1.5 text-xs font-bold ${
                          STATUS_STYLES[lead.status] ||
                          "border-[#cbd5e1] bg-white text-[#0b1f3a]"
                        }`}
                      >
                        {STATUS_OPTIONS.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1.5">
                        <input
                          type="text"
                          value={noteDrafts[lead.id] ?? ""}
                          onChange={(e) =>
                            setNoteDrafts((prev) => ({
                              ...prev,
                              [lead.id]: e.target.value,
                            }))
                          }
                          placeholder="Add note..."
                          aria-label={`Notes for ${lead.name}`}
                          className="w-44 rounded-lg border border-[#cbd5e1] px-2.5 py-1 text-xs"
                        />
                        <button
                          type="button"
                          disabled={savingId === lead.id}
                          onClick={() =>
                            updateLead(lead.id, {
                              notes: noteDrafts[lead.id] ?? "",
                            })
                          }
                          className="rounded-lg bg-[#614ce1] px-2.5 py-1 text-xs font-semibold text-white hover:bg-[#4f3cc9]"
                        >
                          Save
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
