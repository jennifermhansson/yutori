import { useEffect, useRef } from "react";
import { Icons } from "../../../utils/iconsLibrary";

type Props = {
  isOpen: boolean;
  onClose: () => void;
  onRegister: () => void;
};

export default function DailyCheckInPrompt({
  isOpen,
  onClose,
  onRegister,
}: Props) {
  const promptRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (promptRef.current && !promptRef.current.contains(e.target as Node)) {
        onClose();
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div
        ref={promptRef}
        className="relative bg-white w-52 max-w-sm rounded-xl p-7 text-center shadow-xl shadow-black/30"
      >
        <button
          type="button"
          aria-label="Close prompt"
          className="absolute right-1 top-1 bg-transparent p-1 text-sm text-main/70 transition hover:text-main"
          onClick={onClose}
        >
          <Icons.Close className="" />
        </button>

        <p className="mb-4 mt-5 text-s text-main">
          You haven't created <br />a report for today!
        </p>

        <button
          className="rounded-lg bg-primary px-3 py-3 font-semibold text-inverted shadow-sm transition hover:bg-primary-hover mx-auto"
          onClick={onRegister}
        >
          Register your day
        </button>
      </div>
    </div>
  );
}
