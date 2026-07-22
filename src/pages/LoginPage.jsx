import { Link } from "react-router-dom";

import PageShell from "./PageShell";
import Button from "../components/Button";

const inputClass =
  "w-full rounded-xl border border-primary/15 bg-surface px-4 py-3 font-circular-web text-sm text-ink outline-none transition-colors focus:border-primary";

const LoginPage = () => (
  <PageShell
    title="Вход в личный кабинет"
    subtitle="Управляйте подпиской, устройствами и подключениями."
  >
    <form
      className="flex flex-col gap-4 rounded-3xl border border-primary/15 bg-surface/70 p-6 backdrop-blur-sm"
      onSubmit={(e) => e.preventDefault() /* TODO: connect auth backend */}
    >
      <label className="flex flex-col gap-1.5">
        <span className="font-general text-xs font-semibold uppercase tracking-wide text-ink-soft">
          Email
        </span>
        <input type="email" placeholder="you@example.com" className={inputClass} />
      </label>
      <label className="flex flex-col gap-1.5">
        <span className="font-general text-xs font-semibold uppercase tracking-wide text-ink-soft">
          Пароль
        </span>
        <input type="password" placeholder="••••••••" className={inputClass} />
      </label>

      <Button
        type="submit"
        title="Войти"
        containerClass="mt-2 w-full justify-center bg-primary"
      />

      <p className="text-center text-sm text-ink-soft">
        Нет аккаунта?{" "}
        <Link to="/register" className="font-semibold text-primary">
          Создать аккаунт
        </Link>
      </p>
    </form>
  </PageShell>
);

export default LoginPage;
