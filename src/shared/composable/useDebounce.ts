import { onScopeDispose, ref, watch, type MaybeRef, type Ref, unref } from 'vue';

const useDebounce = <T>(value: MaybeRef<T>, delay = 300): Ref<T> => {
  const debouncedValue = ref(unref(value)) as Ref<T>;
  let timeoutId: ReturnType<typeof setTimeout> | undefined;

  watch(
    () => unref(value),
    (newValue) => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        debouncedValue.value = newValue;
      }, delay);
    },
  );

  onScopeDispose(() => clearTimeout(timeoutId));

  return debouncedValue;
};

export { useDebounce };