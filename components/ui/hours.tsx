import { useTranslations } from "next-intl";
import { companyData } from "@/data/company";
import { cn } from "@/lib/cn";

export const Hours = ({ className }: { className?: string }) => {
  const t = useTranslations("contact");
  const rows = [
    { day: t("weekdays"), time: companyData.hours.weekdays },
    { day: t("saturday"), time: companyData.hours.saturday },
    { day: t("sunday"), time: t("closed") },
  ];

  return (
    <dl className={cn("grid max-w-sm gap-2", className)}>
      {rows.map(({ day, time }) => (
        <div key={day} className="flex flex-wrap justify-between gap-x-4">
          <dt className="text-muted">{day}</dt>
          <dd className="font-semibold tabular-nums">
            <bdi>{time}</bdi>
          </dd>
        </div>
      ))}
    </dl>
  );
};
