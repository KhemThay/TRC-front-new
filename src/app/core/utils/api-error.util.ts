import { ToastService } from '../services/toast.service';

export const handleApiError = (error: any, toastService: ToastService): string => {
    const rawDetails = error?.error?.details;

    const errDetails = Array.isArray(rawDetails) ? rawDetails[0] : rawDetails;

    const errMessage = error?.error?.message;

    const finalMessage = errDetails || errMessage;

    if (toastService) {
        toastService.showToast(finalMessage, 'danger');
    }

    return finalMessage;
};
