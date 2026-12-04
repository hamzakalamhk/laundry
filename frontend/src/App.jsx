
import { useState } from "react";
import {
  LayoutDashboard,
  Users,
  WashingMachine,
  Package,
  FlaskConical,
  FileText,
  Settings,
  Languages,
  Menu,
  Bell,
  Search,
  TrendingUp,
  Droplets,
  Weight,
  Clock
} from "lucide-react";

import "./App.css";

const translations = {
  en: {
    dashboard: "Dashboard",
    customers: "Customers",
    production: "Production",
    inventory: "Inventory",
    chemicals: "Chemicals",
    reports: "Reports",
    settings: "Settings",
    overview: "Business overview",
    welcome: "Welcome back",
    today: "Here's what's happening in your laundry today.",
    processed: "Processed Today",
    customersCount: "Total Customers",
    pending: "Pending Orders",
    chemicalUsage: "Chemical Usage",
    recent: "Recent Activity",
    customer: "Customer",
    service: "Service",
    quantity: "Quantity",
    status: "Status",
    date: "Date",
    completed: "Completed",
    processing: "Processing",
    hotel: "Hotel Laundry",
    hospital: "Hospital Laundry",
    search: "Search..."
  },
  ar: {
    dashboard: "لوحة التحكم",
    customers: "العملاء",
    production: "الإنتاج",
    inventory: "المخزون",
    chemicals: "المواد الكيميائية",
    reports: "التقارير",
    settings: "الإعدادات",
    overview: "نظرة عامة على الأعمال",
    welcome: "مرحباً بعودتك",
    today: "إليك ملخص عمليات المغسلة اليوم.",
    processed: "الإنتاج اليوم",
    customersCount: "إجمالي العملاء",
    pending: "الطلبات المعلقة",
    chemicalUsage: "استهلاك المواد الكيميائية",
    recent: "النشاط الأخير",
    customer: "العميل",
    service: "الخدمة",
    quantity: "الكمية",
    status: "الحالة",
    date: "التاريخ",
    completed: "مكتمل",
    processing: "قيد المعالجة",
    hotel: "غسيل الفنادق",
    hospital: "غسيل المستشفيات",
    search: "بحث..."
  }
};

const activities = [
  {
    customer: "Grand Hotel",
    service: "Hotel Laundry",
    quantity: "450 kg",
    status: "completed",
    date: "04 Dec 2026"
  },
  {
    customer: "Al Noor Hospital",
    service: "Hospital Laundry",
    quantity: "820 kg",
    status: "processing",
    date: "04 Dec 2026"
  },
  {
    customer: "City Hotel",
    service: "Hotel Laundry",
    quantity: "320 kg",
    status: "completed",
    date: "04 Dec 2026"
  }
];

export default function App() {
  const [language, setLanguage] = useState("en");
  const [active, setActive] = useState("dashboard");

  const t = translations[language];
  const rtl = language === "ar";

  const menu = [
    ["dashboard", LayoutDashboard],
    ["customers", Users],
    ["production", WashingMachine],
    ["inventory", Package],
    ["chemicals", FlaskConical],
    ["reports", FileText],
    ["settings", Settings]
  ];

  return (
    <div className="app" dir={rtl ? "rtl" : "ltr"}>
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">
            <WashingMachine size={25} />
          </div>
          <div>
            <h2>LaundryFlow</h2>
            <span>Management System</span>
          </div>
        </div>

        <div className="menu-label">
          {t.overview}
        </div>

        <nav>
          {menu.map(([key, Icon]) => (
            <button
              key={key}
              className={`nav-item ${active === key ? "active" : ""}`}
              onClick={() => setActive(key)}
            >
              <Icon size={19} />
              <span>{t[key]}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="user-avatar">LF</div>
          <div>
            <strong>Admin User</strong>
            <span>Administrator</span>
          </div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div className="breadcrumb">
            <span>LaundryFlow</span>
            <span>/</span>
            <strong>{t[active]}</strong>
          </div>

          <div className="top-actions">
            <div className="search">
              <Search size={17} />
              <input placeholder={t.search} />
            </div>

            <button
              className="icon-button"
              onClick={() => setLanguage(rtl ? "en" : "ar")}
              title="Change language"
            >
              <Languages size={20} />
              {rtl ? "EN" : "عربي"}
            </button>

            <button className="icon-button">
              <Bell size={20} />
            </button>
          </div>
        </header>

        <section className="content">
          <div className="page-heading">
            <div>
              <span className="eyebrow">LAUNDRYFLOW / 2026</span>
              <h1>{t.welcome}</h1>
              <p>{t.today}</p>
            </div>

            <div className="date-badge">
              <Clock size={17} />
              04 December 2026
            </div>
          </div>

          <div className="stats-grid">
            <StatCard
              title={t.processed}
              value="2,450 kg"
              change="+12.5%"
              icon={Weight}
            />
            <StatCard
              title={t.customersCount}
              value="125"
              change="+8.2%"
              icon={Users}
            />
            <StatCard
              title={t.pending}
              value="18"
              change="5 new"
              icon={WashingMachine}
            />
            <StatCard
              title={t.chemicalUsage}
              value="86.5 L"
              change="This week"
              icon={Droplets}
            />
          </div>

          <section className="activity-card">
            <div className="section-heading">
              <div>
                <h2>{t.recent}</h2>
                <p>Latest laundry operations</p>
              </div>
              <button className="view-button">
                View all →
              </button>
            </div>

            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>{t.customer}</th>
                    <th>{t.service}</th>
                    <th>{t.quantity}</th>
                    <th>{t.status}</th>
                    <th>{t.date}</th>
                  </tr>
                </thead>
                <tbody>
                  {activities.map((item) => (
                    <tr key={item.customer}>
                      <td className="customer-name">
                        {item.customer}
                      </td>
                      <td>
                        {item.service === "Hotel Laundry"
                          ? t.hotel
                          : t.hospital}
                      </td>
                      <td>{item.quantity}</td>
                      <td>
                        <span className={`status ${item.status}`}>
                          {t[item.status]}
                        </span>
                      </td>
                      <td>{item.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </section>
      </main>
    </div>
  );
}

function StatCard({ title, value, change, icon: Icon }) {
  return (
    <div className="stat-card">
      <div className="stat-top">
        <span>{title}</span>
        <div className="stat-icon">
          <Icon size={21} />
        </div>
      </div>
      <h2>{value}</h2>
      <div className="stat-change">
        <TrendingUp size={15} />
        {change}
      </div>
    </div>
  );
}
