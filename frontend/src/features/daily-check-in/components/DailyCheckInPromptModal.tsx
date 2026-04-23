import { useEffect, useRef } from "react";
import { Icons } from "../../../components/ui/iconsLibrary";

type Props = {
  isOpen: boolean;
  onClose: () => void;
  onRegister: () => void;
};

// Modal prompting user to create todays check-in

export default function DailyCheckInPromptModal({
  isOpen,
  onClose,
  onRegister,
}: Props) {
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
        onClose();
      }
    }

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        onClose();
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div
        ref={modalRef}
        className="relative w-52 max-w-sm rounded-xl bg-white p-7 text-center shadow-xl shadow-black/30"
      >
        <button
          type="button"
          aria-label="Close prompt"
          className="absolute right-1 top-1 bg-transparent p-1 text-sm text-main/70 transition hover:text-main"
          onClick={onClose}
        >
          <Icons.Close />
        </button>

        <p className="mb-4 mt-5 text-s text-main">
          You haven't created <br />a check-in for today!
        </p>

        <button
          type="button"
          className="mx-auto rounded-lg bg-primary px-3 py-3 font-semibold text-inverted shadow-sm transition hover:bg-primary-hover"
          onClick={onRegister}
        >
          Register your day
        </button>
      </div>
    </div>
  );
}
