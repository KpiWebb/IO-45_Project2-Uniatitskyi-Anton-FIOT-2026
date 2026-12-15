import { Trash2 } from 'lucide-react';

import Modal from '../../components/ui/Modal';

export default function DeleteTaskDialog({
    task,
    onConfirm,
    onCancel,
}) {
    return (
        <Modal title="Delete task" onClose={onCancel}>
            <div className="flex items-start gap-4">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-red-50 text-danger">
                    <Trash2 size={20} strokeWidth={1.8} />
                </div>

                <div className="min-w-0">
                    <h3 className="text-sm font-medium">
                        Delete this task?
                    </h3>

                    <p className="mt-2 break-words text-sm leading-relaxed text-muted">
                        Are you sure you want to delete{' '}
                        <span className="font-medium text-ink">
                            "{task.title}"
                        </span>
                        ? This action cannot be undone.
                    </p>
                </div>
            </div>

            <div className="mt-6 flex justify-end gap-3 border-t border-line pt-5">
                <button
                    type="button"
                    onClick={onCancel}
                    className="rounded-md border border-line px-4 py-2.5 text-sm font-medium hover:bg-canvas"
                >
                    Cancel
                </button>

                <button
                    type="button"
                    onClick={() => onConfirm(task.id)}
                    className="rounded-md bg-danger px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#965447]"
                >
                    Delete task
                </button>
            </div>
        </Modal>
    );
}