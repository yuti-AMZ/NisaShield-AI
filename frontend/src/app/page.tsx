
"use client";

import {
  ShieldCheck,
  LayoutDashboard,
  ScanFace,
  Image,
  FileText,
  Settings,
  Bell,
  Search,
  ChevronRight,
  ArrowUpRight,
  Shield,
  Eye,
  Clock3,
  LockKeyhole,
  Plus,
  Menu,
} from "lucide-react";

const navigation = [
  { label: "Overview", icon: LayoutDashboard, active: true },
  { label: "Face Watch", icon: ScanFace },
  { label: "Potential Matches", icon: Image },
  { label: "Reports", icon: FileText },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f8f8fc] text-[#17172b]">
      <div className="flex min-h-screen">
        {/* Sidebar */}
        <aside className="hidden w-[250px] shrink-0 border-r border-[#e9e8f1] bg-white px-5 py-7 lg:flex lg:flex-col">
          <div className="mb-12 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#6956d9] text-white">
              <ShieldCheck size={23} />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight">NisaShield</h1>
              <p className="text-xs text-[#77778e]">AI Protection</p>
            </div>
          </div>

          <p className="mb-4 px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-[#9998aa]">
            Workspace
          </p>

          <nav className="space-y-1">
            {navigation.map((item) => {
              const Icon = item.icon;

              return (
                <a
                  key={item.label}
                  href="#"
                  className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${
                    item.active
                      ? "bg-[#f0edff] text-[#6956d9]"
                      : "text-[#77778e] hover:bg-[#f8f8fc] hover:text-[#17172b]"
                  }`}
                >
                  <Icon size={19} />
                  {item.label}
                  {item.label === "Potential Matches" && (
                    <span className="ml-auto rounded-full bg-[#fce9e9] px-2 py-0.5 text-[10px] text-[#d45d5d]">
                      0
                    </span>
                  )}
                </a>
              );
            })}
          </nav>

          <div className="mt-auto">
            <div className="mb-5 rounded-2xl bg-[#f7f5ff] p-4">
              <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-white text-[#6956d9]">
                <LockKeyhole size={18} />
              </div>
              <h3 className="text-sm font-semibold">Your privacy matters</h3>
              <p className="mt-2 text-xs leading-5 text-[#77778e]">
                Your protection profile is under your control.
              </p>
            </div>

            <a
              href="#"
              className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-[#77778e] hover:bg-[#f8f8fc]"
            >
              <Settings size={19} />
              Settings
            </a>

            <div className="mt-4 flex items-center gap-3 border-t border-[#e9e8f1] pt-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#eeeaff] text-sm font-bold text-[#6956d9]">
                Y
              </div>
              <div>
                <p className="text-sm font-semibold">Your Account</p>
                <p className="text-xs text-[#9998aa]">Personal workspace</p>
              </div>
            </div>
          </div>
        </aside>

        {/* Main content */}
        <section className="min-w-0 flex-1">
          {/* Top bar */}
          <header className="flex h-[76px] items-center justify-between border-b border-[#e9e8f1] bg-white px-5 md:px-9">
            <div className="flex items-center gap-3">
              <button className="text-[#77778e] lg:hidden" aria-label="Open menu">
                <Menu size={22} />
              </button>
              <div>
                <p className="text-sm font-semibold">Overview</p>
                <p className="hidden text-xs text-[#9998aa] sm:block">
                  Your digital safety at a glance
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                aria-label="Search"
                className="hidden h-10 w-10 items-center justify-center rounded-xl border border-[#e9e8f1] text-[#77778e] sm:flex"
              >
                <Search size={18} />
              </button>
              <button
                aria-label="Notifications"
                className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-[#e9e8f1] text-[#77778e]"
              >
                <Bell size={18} />
                <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#e77979]" />
              </button>
              <div className="hidden h-9 w-9 items-center justify-center rounded-full bg-[#eeeaff] text-sm font-bold text-[#6956d9] sm:flex">
                Y
              </div>
            </div>
          </header>

          {/* Dashboard */}
          <div className="mx-auto max-w-[1400px] space-y-7 p-5 md:p-9">
            {/* Welcome */}
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
              <div>
                <p className="mb-2 text-sm font-medium text-[#6956d9]">
                  YOUR DIGITAL SAFETY SPACE
                </p>
                <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
                  Welcome to NisaShield
                </h2>
                <p className="mt-2 text-sm text-[#77778e]">
                  Take control of your digital identity and online safety.
                </p>
              </div>

              <button className="flex items-center justify-center gap-2 rounded-xl bg-[#6956d9] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-[#6956d9]/15 transition hover:bg-[#5140bd]">
                <Plus size={18} />
                Set up protection
              </button>
            </div>

            {/* Protection status */}
            <div className="relative overflow-hidden rounded-3xl bg-[#211d46] p-6 text-white md:p-8">
              <div className="absolute -right-16 -top-24 h-72 w-72 rounded-full border-[35px] border-white/[0.04]" />
              <div className="absolute -bottom-32 right-40 h-64 w-64 rounded-full bg-[#6956d9]/20 blur-3xl" />

              <div className="relative z-10 flex flex-col justify-between gap-8 md:flex-row md:items-center">
                <div>
                  <div className="mb-5 flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-[#f4c96b]" />
                    <span className="text-xs font-medium tracking-wide text-[#d4d0f0]">
                      PROTECTION STATUS
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold md:text-3xl">
                    Your protection is not set up yet
                  </h3>
                  <p className="mt-3 max-w-xl text-sm leading-6 text-[#c2bfdc]">
                    Create your protection profile to begin testing face
                    matching against our controlled demonstration dataset.
                  </p>
                  <button className="mt-6 flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#5140bd] transition hover:bg-[#f0edff]">
                    Get started
                    <ChevronRight size={17} />
                  </button>
                </div>

                <div className="flex h-32 w-32 shrink-0 items-center justify-center self-center rounded-full border border-white/15 bg-white/[0.06] md:mr-10">
                  <Shield size={55} strokeWidth={1.3} className="text-[#c7baff]" />
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {[
                {
                  title: "Protection profile",
                  value: "Not set up",
                  description: "Complete your profile",
                  icon: ShieldCheck,
                  color: "bg-[#eeeaff] text-[#6956d9]",
                },
                {
                  title: "Scans completed",
                  value: "0",
                  description: "No scans yet",
                  icon: Eye,
                  color: "bg-[#e7f4ff] text-[#4c91d3]",
                },
                {
                  title: "Potential matches",
                  value: "0",
                  description: "Nothing to review",
                  icon: ScanFace,
                  color: "bg-[#fff1e7] text-[#df9254]",
                },
                {
                  title: "Reports prepared",
                  value: "0",
                  description: "No reports yet",
                  icon: FileText,
                  color: "bg-[#e8f7ef] text-[#4eaa78]",
                },
              ].map((stat) => {
                const Icon = stat.icon;

                return (
                  <div
                    key={stat.title}
                    className="rounded-2xl border border-[#e9e8f1] bg-white p-5"
                  >
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-medium text-[#77778e]">
                        {stat.title}
                      </p>
                      <div className={`rounded-xl p-2.5 ${stat.color}`}>
                        <Icon size={19} />
                      </div>
                    </div>
                    <h3 className="mt-5 text-2xl font-bold">{stat.value}</h3>
                    <p className="mt-1 text-xs text-[#9998aa]">
                      {stat.description}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Lower sections */}
            <div className="grid gap-6 xl:grid-cols-3">
              <div className="rounded-2xl border border-[#e9e8f1] bg-white p-6 xl:col-span-2">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-bold">Recent activity</h3>
                    <p className="mt-1 text-xs text-[#9998aa]">
                      Your latest protection activity
                    </p>
                  </div>
                  <Clock3 size={20} className="text-[#9998aa]" />
                </div>

                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f5f3ff] text-[#6956d9]">
                    <Clock3 size={25} />
                  </div>
                  <h4 className="text-sm font-semibold">No activity yet</h4>
                  <p className="mt-2 max-w-xs text-xs leading-5 text-[#9998aa]">
                    Your scans and protection updates will appear here once
                    you get started.
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-[#e9e8f1] bg-white p-6">
                <h3 className="font-bold">Safety center</h3>
                <p className="mt-1 text-xs text-[#9998aa]">
                  Helpful resources for your safety
                </p>

                <div className="mt-5 space-y-4">
                  {[
                    {
                      title: "Protect your identity",
                      description: "Learn about digital identity safety",
                    },
                    {
                      title: "Understand image misuse",
                      description: "Know what to look for online",
                    },
                    {
                      title: "Know your reporting options",
                      description: "Explore available support channels",
                    },
                  ].map((resource) => (
                    <a
                      key={resource.title}
                      href="#"
                      className="group flex items-start justify-between gap-3 rounded-xl p-2 transition hover:bg-[#f8f8fc]"
                    >
                      <div>
                        <p className="text-sm font-semibold">
                          {resource.title}
                        </p>
                        <p className="mt-1 text-xs leading-5 text-[#9998aa]">
                          {resource.description}
                        </p>
                      </div>
                      <ArrowUpRight
                        size={17}
                        className="mt-1 shrink-0 text-[#9998aa] transition group-hover:text-[#6956d9]"
                      />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <p className="pb-3 text-center text-xs text-[#aaa9b8]">
              NisaShield AI · Your digital safety, your control.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
