import Accordian from "./components/accordian/Accordian";
import RandomColor from "./components/random-color/RandomColor";
import StarRating from "./components/star-rating/starRating";
const App = () => {
  return (
    <div>
      {/* <Accordian /> */}
      {/* <RandomColor/> */}
      <StarRating noOfStar={10}/>
    </div>
  );
};

export default App;
