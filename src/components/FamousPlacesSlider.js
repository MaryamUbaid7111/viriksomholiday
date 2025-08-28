// components/FamousPlacesCarousel.js
import React, { useRef, useState } from "react";
import { View, Dimensions, PanResponder } from "react-native";
import Carousel from "react-native-reanimated-carousel";
import RenderHtml from "react-native-render-html";

const { width } = Dimensions.get("window");

const FamousPlacesSlider = ({ data, content, renderItem, baseTagStyles }) => {
  const famousPlacesCarouselRef = useRef(null);
  const [famousPlacesCarouselIndex, setFamousPlacesCarouselIndex] = useState(0);

  // PanResponder to allow vertical scroll from carousel area
  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (evt, gestureState) => {
        // Return true only for vertical gestures
        return Math.abs(gestureState.dy) > Math.abs(gestureState.dx);
      },
      onPanResponderTerminationRequest: () => true,
      onPanResponderRelease: () => {},
    })
  ).current;

  return (
    <>
      {content && (
        <View style={{ paddingHorizontal: 20 }}>
          <RenderHtml
            source={{ html: content || "" }}
            tagsStyles={baseTagStyles}
          />
        </View>
      )}

      <View {...panResponder.panHandlers}>
        <Carousel
          autoPlay={false}
          autoPlayReverse={false}
          vertical={false}
          ref={famousPlacesCarouselRef}
          autoPlayInterval={2000}
          loop={true}
          data={data}
          height={350}
          width={width}
          pagingEnabled={true}
          snapEnabled={true}
          mode="parallax"
          modeConfig={{
            parallaxScrollingScale: 0.9,
            parallaxScrollingOffset: 50,
          }}
          onSnapToItem={(index) => setFamousPlacesCarouselIndex(index)}
          renderItem={renderItem}
        />
      </View>
    </>
  );
};

export default FamousPlacesSlider;
