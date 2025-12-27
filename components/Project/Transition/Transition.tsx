import MotionBlocks from "./MotionBlocks";
import "./Transition.css";

const Transition = (Page) => {
  // eslint-disable-next-line react/display-name
  return () => (
    <>
      <Page />

      <MotionBlocks mode="in" />
      <MotionBlocks mode="out" />
    </>
  );
};

export default Transition;
