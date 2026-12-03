export default function getDataGridTourGuideOptions(
  actionsButtonRef,
  actionStepOrder = 3,
) {
  const isMobile = () => matchMedia("(max-width: 768px)").matches;

  return {
    onBeforeStart() {
      if (isMobile()) actionsButtonRef.current?.open();
    },
    onBeforeStepChange(from, to) {
      if (!actionsButtonRef.current || !isMobile()) return;

      if (
        (from === 0 && to === 1) ||
        (from === actionStepOrder && to === actionStepOrder - 1)
      ) {
        actionsButtonRef.current.close();
      } else if (
        (from === actionStepOrder - 1 && to === actionStepOrder) ||
        (from === 1 && to === 0)
      ) {
        actionsButtonRef.current.open();
      }
    },
    onFinish() {
      actionsButtonRef.current?.close();
    },
  };
}
