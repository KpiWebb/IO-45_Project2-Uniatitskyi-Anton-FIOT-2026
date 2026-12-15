import { useEffect, useRef, useId } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';

export default function Modal({ title, children, onClose }) {
    const dialog = useRef(null);
    const titleId = useId();

    useEffect(() => {
        if (!dialog.current.open) {
            dialog.current.showModal();
        }
    }, []);

    return createPortal(
        <dialog
            ref={dialog}
            onClose={onClose}
            aria-labelledby={titleId}
            className="fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%-24px)] max-w-lg overflow-y-auto rounded-lg border border-line bg-surface p-0 text-ink shadow-xl backdrop:bg-black/30"
        >
            <div className="flex items-center justify-between border-b border-line px-4 py-4 sm:px-6">
                <h2
                    id={titleId}
                    className="text-base font-semibold"
                >
                    {title}
                </h2>

                <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close dialog"
                    className="rounded-md p-1.5 text-muted hover:bg-canvas hover:text-ink"
                >
                    <X size={19} />
                </button>
            </div>

            <div className="p-4 sm:p-6">
                {children}
            </div>
        </dialog>,
        document.body
    );
}