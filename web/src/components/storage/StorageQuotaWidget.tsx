import useSWR from "swr";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { LuHardDrive, LuActivity, LuClock, LuShieldCheck } from "react-icons/lu";
import { cn } from "@/lib/utils";

export type StorageQuotaResponse = {
  role: string;
  username: string;
  quota_gb: number;
  used_gb: number;
  used_mb: number;
  usage_percent: number | null;
  remaining_gb: number | null;
  bandwidth_mb_hr: number;
  estimated_hours_continuous: number | null;
  estimated_days_continuous: number | null;
  estimated_days_motion: number | null;
  threshold_percent: number;
  allowed_cameras: string[];
};

export function useStorageQuota() {
  return useSWR<StorageQuotaResponse>("recordings/storage/quota", {
    revalidateOnFocus: false,
    revalidateOnReconnect: true,
    refreshInterval: 60000,
  });
}

export default function StorageQuotaWidget({ className }: { className?: string }) {
  const { data: quota, isLoading } = useStorageQuota();

  if (isLoading || !quota || !quota.quota_gb || quota.quota_gb <= 0) {
    return null;
  }

  const percent = quota.usage_percent ?? 0;
  const isWarning = percent >= 75 && percent < 90;
  const isCritical = percent >= 90;

  return (
    <div
      className={cn(
        "flex flex-col gap-2 rounded-lg border border-border/60 bg-muted/30 p-2.5",
        className,
      )}
    >
      <div className="flex items-center justify-between text-xs">
        <span className="flex items-center gap-1.5 font-medium text-foreground">
          <LuHardDrive className="size-3.5 text-primary" />
          Almacenamiento
        </span>
        <Badge
          variant={isCritical ? "destructive" : isWarning ? "secondary" : "outline"}
          className="text-[10px] font-semibold px-1.5 py-0"
        >
          {percent}%
        </Badge>
      </div>

      <Progress
        value={percent}
        className={cn(
          "h-2",
          isCritical
            ? "[&>div]:bg-destructive"
            : isWarning
              ? "[&>div]:bg-orange-500"
              : "[&>div]:bg-selected",
        )}
      />

      <div className="flex items-center justify-between text-[11px] text-muted-foreground font-mono">
        <span>{quota.used_gb} GB usados</span>
        <span>{quota.quota_gb} GB total</span>
      </div>

      <div className="mt-1 grid grid-cols-2 gap-1.5 border-t border-border/40 pt-1.5 text-[10px] text-muted-foreground">
        <div className="flex items-center gap-1">
          <LuActivity className="size-3 text-[#06B6D4]" />
          <span>{quota.bandwidth_mb_hr} MB/h</span>
        </div>
        <div className="flex items-center gap-1">
          <LuClock className="size-3 text-selected" />
          <span>~{quota.estimated_days_motion ?? 0}d eventos</span>
        </div>
      </div>

      <div className="flex items-center gap-1 text-[9px] text-muted-foreground/80">
        <LuShieldCheck className="size-3 text-[#06B6D4]" />
        <span>Reciclaje FIFO preventivo activo (90%)</span>
      </div>
    </div>
  );
}

export function StorageQuotaStatusbarBadge() {
  const { data: quota } = useStorageQuota();

  if (!quota || !quota.quota_gb || quota.quota_gb <= 0) {
    return null;
  }

  const percent = quota.usage_percent ?? 0;
  const isCritical = percent >= 90;
  const isWarning = percent >= 75 && percent < 90;

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <div className="flex cursor-pointer items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground">
          <LuHardDrive
            className={cn(
              "size-3.5",
              isCritical
                ? "text-destructive"
                : isWarning
                  ? "text-orange-400"
                  : "text-primary",
            )}
          />
          <span className="font-mono">
            {quota.used_gb}/{quota.quota_gb} GB ({percent}%)
          </span>
        </div>
      </TooltipTrigger>
      <TooltipContent side="top" className="flex flex-col gap-1 text-xs">
        <div className="font-semibold">Espacio de Almacenamiento</div>
        <div>
          Uso: {quota.used_gb} GB de {quota.quota_gb} GB ({percent}%)
        </div>
        <div>Bitrate actual: {quota.bandwidth_mb_hr} MB/h</div>
        <div>Retención continua: ~{quota.estimated_days_continuous ?? 0} días</div>
        <div>Retención por movimiento: ~{quota.estimated_days_motion ?? 0} días</div>
        <div className="text-[10px] text-muted-foreground mt-0.5 border-t border-border/40 pt-0.5">
          Borrado automático de grabaciones antiguas al superar el 90%.
        </div>
      </TooltipContent>
    </Tooltip>
  );
}
