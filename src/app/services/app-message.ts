import { Service, signal } from '@angular/core';
import { AppMessage, AppMessageType } from '../models/app-messages.model';

@Service()
export class AppMessageService {
    private readonly _messages = signal<AppMessage[]>([]);
    private readonly timers = new Map<string, ReturnType<typeof setTimeout>>();
    readonly messages = this._messages.asReadonly();

    show(type: AppMessageType, message: string, duration = 4000): void {
        const notification: AppMessage = {
            id: crypto.randomUUID(),
            type,
            message,
            duration
        };

        this._messages.update(messages => [...messages, notification]);

        const timer = setTimeout(() => {
            this.dismiss(notification.id);
        }, duration);

        this.timers.set(notification.id, timer);
    }

    success(message: string, duration = 4000): void {
        this.show('success', message, duration);
    }

    error(message: string, duration = 5000): void {
        this.show('error', message, duration);
    }

    warning(message: string, duration = 4000): void {
        this.show('warning', message, duration);
    }

    info(message: string, duration = 4000): void {
        this.show('info', message, duration);
    }

    dismiss(id: string): void {
        const timer = this.timers.get(id);

        if (timer) {
            clearTimeout(timer);
            this.timers.delete(id);
        }

        this._messages.update(messages =>
            messages.filter(message => message.id !== id)
        );
    }
}