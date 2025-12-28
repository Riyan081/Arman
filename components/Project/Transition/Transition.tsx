/* eslint-disable react/display-name */
import MotionBlocks from "./MotionBlocks";
import "./Transition.css";

const Transition = (Page) => {
  // eslint-disable-next-line react/display-name
  // 1. Accept 'props' here 👇
  return (props) => (
    <>
      {/* 2. Pass those props down to the Page component 👇 */}
      <Page {...props} />

      <MotionBlocks mode="in" />
      <MotionBlocks mode="out" />
    </>
  );
};

export default Transition;