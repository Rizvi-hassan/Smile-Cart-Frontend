import { memo, useEffect, useRef, useState } from "react";

import { useShowProduct } from "hooks/reactQuery/useProductsApi";
import { Left, Right } from "neetoicons";
import { Button } from "neetoui";
import { append } from "ramda";
import { useParams } from "react-router-dom";

// eslint-disable-next-line arrow-body-style
const Carousel = () => {
  const { slug } = useParams();

  const [currentIndex, setCurrentIndex] = useState(0);
  const intervalRef = useRef(null);

  const { data: { imageUrl, imageUrls: partialImageUrls, title } = {} } =
    useShowProduct(slug);
  const imageUrls = append(imageUrl, partialImageUrls);

  useEffect(() => {
    intervalRef.current = setInterval(handleNext, 3000);

    return () => clearInterval(intervalRef.current);
  }, [handleNext]);

  const resetTimer = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = setInterval(handleNext, 3000);
  };

  // eslint-disable-next-line react-hooks/exhaustive-deps, no-undef
  const handleNext = useCallback(() => {
    setCurrentIndex(prevIndex => (prevIndex + 1) % imageUrls.length);
  });

  const handlePrevious = () => {
    setCurrentIndex(
      prevIndex => (prevIndex - 1 + imageUrls.length) % imageUrls.length
    );
  };

  return (
    <div className="">
      <div className="mx-auto flex w-72 items-center">
        <Button
          className="shrink-0 focus-within:ring-0 hover:bg-transparent"
          icon={Left}
          style="text"
          onClick={() => {
            handlePrevious();
            resetTimer();
          }}
        />
        <img
          alt={title}
          className="max-w-56 h-56 max-h-56 w-56"
          src={imageUrls[currentIndex]}
        />
        <Button
          className="shrink-0 focus-within:ring-0 hover:bg-transparent"
          icon={Right}
          style="text"
          onClick={() => {
            handleNext();
            resetTimer();
          }}
        />
      </div>
      <div className="mx-auto mt-2 flex w-20 justify-center space-x-1">
        {imageUrls.map((_, index) => (
          <span
            key={index}
            className={`neeto-ui-border-black ${
              currentIndex === index ? "neeto-ui-bg-black" : ""
            } neeto-ui-rounded-full h-3 w-3 cursor-pointer border`}
            onClick={() => setCurrentIndex(index)}
          />
        ))}
      </div>
    </div>
  );
};

export default memo(Carousel);
