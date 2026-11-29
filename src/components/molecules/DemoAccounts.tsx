import { useTranslation } from "react-i18next";
import type { DemoAccount } from "@/config/projects";

interface DemoAccountsProps {
  accounts: readonly DemoAccount[];
}

const COLUMNS = ["portal", "email", "password"] as const;

export default function DemoAccounts({ accounts }: DemoAccountsProps) {
  const { t } = useTranslation();

  return (
    <div className="overflow-x-auto rounded-md border border-line bg-elev">
      <table className="w-full text-sm">
        <caption className="sr-only">{t("work.demo.caption")}</caption>
        <thead className="bg-elev-2 text-muted">
          <tr>
            {COLUMNS.map((column) => (
              <th
                key={column}
                scope="col"
                className="px-4 py-3 text-start font-medium"
              >
                {t(`work.demo.${column}`)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {accounts.map((account) => (
            <tr key={account.role} className="border-t border-line">
              <th
                scope="row"
                className="px-4 py-3 text-start font-medium text-text"
              >
                {t(`work.demo.roles.${account.role}`)}
              </th>
              <td
                dir="ltr"
                className="px-4 py-3 text-start font-mono text-xs text-muted"
              >
                {account.email}
              </td>
              <td
                dir="ltr"
                className="px-4 py-3 text-start font-mono text-xs text-muted"
              >
                {account.password}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
