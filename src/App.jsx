import Accordian from "./components/accordian/Accordian";
import ImageSlider from "./components/image-slider/ImageSlider";
import Index from "./components/load-more-data";
import RandomColor from "./components/random-color/RandomColor";
import StarRating from "./components/star-rating/starRating";
const App = () => {
  return (
    <div>
      {/* <Accordian /> */}
      {/* <RandomColor/> */}
      {/* <StarRating noOfStar={10}/> */}
      {/* <ImageSlider
        url={"https://picsum.photos/v2/list"}
        limit={"10"}
        page={"1"}
      /> */}
      <Index/>
    </div>
  );
};

export default App;
