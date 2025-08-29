
import React, { useState, useCallback, memo, useRef } from 'react';
import { View, Text, Image, Dimensions, StyleSheet, TouchableOpacity } from 'react-native';
import RenderHTML from 'react-native-render-html';
import AppIntroSlider from 'react-native-app-intro-slider';
import RightIcon from '../assets/images/Rightarrow.svg';
import LeftIcon from '../assets/images/Leftarrow.svg';
import colors from '../constants/colors';

const { width } = Dimensions.get('window');

function stripHtmlTags(html) {
  return html?.replace(/<[^>]*>?/gm, '') || '';
}

// Shared tag styles for HTML content
const baseTagStyles = {
  p: { fontSize: 12, textAlign: 'center', paddingBottom: 0 },
  h1: {
    backgroundColor: 'rgba(1, 190, 158, 0.08)',
    color: colors.darkGray,
    fontWeight: 'bold',
    fontSize: 14,
    borderRadius: 6,
    textAlign: 'center',
  },
  h2: {
    color: colors.darkGray,
    fontWeight: 'bold',
    fontSize: 18,
    textAlign: 'center',
  },
};
const SlideItem = memo(({ item }) => {
  const plainText = stripHtmlTags(item.description || item.details);
  const initialLength = 200;
  const displayText = plainText.length > initialLength
    ? `${plainText.substring(0, initialLength)}...`
    : plainText;
  return (
    <View style={styles.slideItem}>
      <Image
        source={{ uri: item.image || 'https://via.placeholder.com/400x200?text=No+Image' }}
        style={styles.sliderImage}
      />
      <View style={styles.sliderContent}>
        <Text style={styles.sliderTitle}>{item.title}</Text>
        <Text style={styles.descriptionText}  numberOfLines={5}>{displayText}</Text>
      </View>
    </View>
  );
});
export default function FamousFoodSlider({ title = '', data = [] }) {
  if (!data.length) return null;

  const sliderRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const renderItem = useCallback(({ item }) => <SlideItem item={item} />, []);

  const goNext = () => {
    if (sliderRef.current && currentIndex < data.length - 1) {
      sliderRef.current.goToSlide(currentIndex + 1, true);
    }
  };
  const goPrev = () => {
    if (sliderRef.current && currentIndex > 0) {
      sliderRef.current.goToSlide(currentIndex - 1, true);
    }
  };
  return (
    <View style={styles.container}>
      <View style={styles.titleWrapper}>
        <RenderHTML
          contentWidth={width}
          source={{ html: title || `<h2></h2>` }}
          tagsStyles={baseTagStyles}
        />
      </View>
      <View style={styles.sliderSection}>
        <AppIntroSlider
          ref={sliderRef}
          data={data}
          renderItem={renderItem}
          showDoneButton={false}
          showNextButton={false}
          dotStyle={{ height: 0, width: 0 }} // Hide dots
          activeDotStyle={{ height: 0, width: 0 }}
          horizontal
          onSlideChange={(index) => setCurrentIndex(index)}
        />
        {/* Left arrow */}
        <TouchableOpacity
          style={[styles.arrowButton, styles.leftArrow]}
          onPress={goPrev}
          disabled={currentIndex === 0}
        >
          <LeftIcon width={25} height={25} />
        </TouchableOpacity>

        {/* Right arrow */}
        <TouchableOpacity
          style={[styles.arrowButton, styles.rightArrow]}
          onPress={goNext}
          disabled={currentIndex === data.length - 1}
        >
          <RightIcon width={25} height={25} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 30,
    justifyContent: 'center',
    paddingBottom:10
  },
  titleWrapper: {
    marginBottom: 10,
    paddingHorizontal: 20,
  },
  sliderSection: {
    position: 'relative',
  },
  slideItem: {
    backgroundColor: 'white',
    borderRadius: 10,
    marginHorizontal: 10,
    marginVertical:10,
    overflow: 'hidden',
    elevation: 2,
    flex: 1,

  },
  sliderImage: {
    width: width - 40,
    height: 160,
    resizeMode: 'cover',
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },
  sliderContent: {
    overflow:"hidden",
    padding: 15,
    height: 160,
    paddingBottom:10
  },
  sliderTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.black,
    marginBottom: 5,
    textAlign: 'center',
     paddingHorizontal:20
  },
  descriptionText: {
    fontSize: 14,
    lineHeight: 18,
    color: colors.gray,
    textAlign: 'center',
    paddingBottom:10
   
  },
  arrowButton: {
    position: 'absolute',
    top: '45%',
    width: 50,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 25,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    zIndex: 10,
  },
  leftArrow: {
    left: 5,
  },
  rightArrow: {
    right: 5,
  },
});
