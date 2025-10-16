const Ad = ({ colse }) => {
  return (
    <div className="ad-container">
      <div className="ad">
        <span onClick={() => colse(false)} className="close">
          &#10008;
        </span>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatem
          atque ex ipsum blanditiis nemo aliquam corrupti. Aliquid, ipsum
        </p>
        <p>
          reprehenderit minus ipsam at tempora ratione ipsa placeat excepturi
          necessitatibus optio sed.
        </p>
      </div>
    </div>
  );
};

export default Ad;
