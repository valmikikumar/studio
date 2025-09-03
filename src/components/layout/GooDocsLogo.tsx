import { cn } from "@/lib/utils";

export default function GooDocsLogo() {
  return (
    <div className="flex items-center text-2xl font-bold text-blue-500">
      <span>Goog</span>
      <div className="relative mx-[-2px]">
        <span>D</span>
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[18px] h-[18px] fill-current"
        >
          <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M13,3.5L18.5,9H13V3.5M12,11H18V13H12V11M12,15H18V17H12V15M7,11H9V13H7V11M7,15H9V17H7V15Z" />
        </svg>
      </div>
      <span>ocs</span>
    </div>
  );
}
