import { ref, type Ref } from "vue";

const useOptimistic = <T>(source: Ref<T[]>) => {
  const optimisticState = ref<T[]>([...source.value]) as Ref<T[]>;
  const isPending = ref(false);
  const error = ref<unknown>(null);
  let currentController: AbortController | null = null;

  const update = async (newState: T[], asyncAction: () => Promise<void>) => {
    currentController?.abort();
    currentController = new AbortController();

    const previousState = [...optimisticState.value];
    optimisticState.value = newState;
    isPending.value = true;
    error.value = null;

    try {
      await asyncAction();
      optimisticState.value = [...source.value];
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") return;
      optimisticState.value = previousState;
      error.value = err;
      throw err;
    } finally {
      isPending.value = false;
    }
  };

  return { optimisticState, isPending, error, update };
};

export { useOptimistic };