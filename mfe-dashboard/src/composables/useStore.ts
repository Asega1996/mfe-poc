import { inject } from 'vue';
import type { AppDispatch, RootState } from '@/store';

export const useStore = () => {
    const store = inject<{ dispatch: AppDispatch; getState: () => RootState }>('store');
    if (!store) throw new Error('Store not provided!');
    return store;
};