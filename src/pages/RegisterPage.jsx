import { Link, useSearchParams } from "react-router-dom";

import PageShell from "./PageShell";
import Button from "../components/Button";
import { plans } from "../data/plans";

const inputClass =
  "w-full rounded-xl border border-primary/15 bg-surface px-4 py-3 font-circular-web text-sm text-ink outline-none transition-colors focus:border-primary";

const RegisterPage = () => {
  const [params] = useSearchParams();
  const planId = params.get("plan");
  const selectedPlan = plans.find((p) => p.id === planId);

  return (
    <PageShell
      title="Создание аккаунта"
      subtitle="Регистрация, выбор тарифа и подключение — за несколько минут."
    >
      <form
        className="flex flex-col gap-4 rounded-3xl border border-primary/15 bg-surface/70 p-6 backdrop-blur-sm"
        onSubmit={(e) => e.preventDefault() /* TODO: connect registration backend */}
      >
        {selectedPlan && (
          <div className="flex items-center justify-between rounded-xl bg-background-secondary px-4 py-3">
            <div>
              <p className="text-xs uppercase tracking-wide text-ink-soft">
                Выбранный тариф
              </p>
              <p className="font-grotesk font-bold text-ink">
                {selectedPlan.name} · {selectedPlan.period}
              </p>
            </div>
            <span className="font-grotesk text-lg font-bold text-primary">
              {selectedPlan.price} ₽
            </span>
          </div>
        )}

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
          <input type="password" placeholder="Придумайте пароль" className={inputClass} />
        </label>

        <Button
          type="submit"
          title="Создать аккаунт"
          containerClass="mt-2 w-full justify-center bg-primary"
        />

        <p className="text-center text-xs text-ink-soft">
          Оплата и подключение появятся после интеграции backend.
        </p>
        <p className="text-center text-sm text-ink-soft">
          Уже есть аккаунт?{" "}
          <Link to="/login" className="font-semibold text-primary">
            Войти
          </Link>
        </p>
      </form>
    </PageShell>
  );
};

export default RegisterPage;
