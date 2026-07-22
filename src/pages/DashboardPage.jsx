import { FaLaptop, FaMobileAlt, FaDownload } from "react-icons/fa";

import PageShell from "./PageShell";
import Button from "../components/Button";

// Mock dashboard preview. Real subscription/device data comes from the backend.
const devices = [
  { icon: FaLaptop, name: "Windows · Ноутбук", status: "Подключено" },
  { icon: FaMobileAlt, name: "Android · Телефон", status: "Активно" },
];

const DashboardPage = () => (
  <PageShell
    title="Личный кабинет"
    subtitle="Демо-версия. Данные подписки появятся после интеграции backend."
    maxWidth="max-w-2xl"
  >
    <div className="flex flex-col gap-5">
      <div className="rounded-3xl border border-primary/15 bg-surface p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-wide text-ink-soft">
              Текущий тариф
            </p>
            <p className="font-grotesk text-xl font-bold text-ink">
              3 месяца · до 5 устройств
            </p>
          </div>
          <span className="rounded-full bg-state-success/15 px-3 py-1 text-xs font-semibold text-state-success">
            Активен
          </span>
        </div>
        <Button
          href="#"
          title="Скачать конфигурацию"
          leftIcon={<FaDownload className="mr-1" />}
          containerClass="mt-5 bg-primary"
        />
      </div>

      <div className="rounded-3xl border border-primary/15 bg-surface p-6">
        <p className="mb-4 font-grotesk font-bold text-ink">Устройства</p>
        <div className="flex flex-col gap-3">
          {devices.map((d) => {
            const Icon = d.icon;
            return (
              <div
                key={d.name}
                className="flex items-center justify-between rounded-2xl bg-background-secondary px-4 py-3"
              >
                <div className="flex items-center gap-3">
                  <Icon className="text-primary" />
                  <span className="text-sm text-ink">{d.name}</span>
                </div>
                <span className="text-xs font-semibold text-state-success">
                  {d.status}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  </PageShell>
);

export default DashboardPage;
