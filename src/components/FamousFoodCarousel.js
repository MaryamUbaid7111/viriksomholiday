
// import React, { useRef, useState, useCallback, memo } from 'react';
// import { View, Text, Image, TouchableOpacity, Dimensions, StyleSheet, ScrollView } from 'react-native';
// import Carousel from 'react-native-reanimated-carousel';
// import RenderHTML from 'react-native-render-html';
// import RightIcon from '../assets/images/Rightarrow.svg';
// import LeftIcon from '../assets/images/Leftarrow.svg';
// import colors from '../constants/colors';
// import { useSharedValue } from 'react-native-reanimated';

// const { width } = Dimensions.get('window');

// function stripHtmlTags(html) {
//   return html?.replace(/<[^>]*>?/gm, '') || '';
// }

// // Shared tag styles for HTML content
// const baseTagStyles = {
//   p: { fontSize: 14, textAlign: 'center', paddingBottom: 0 },
//   h1: {
//     backgroundColor: 'rgba(1, 190, 158, 0.08)',
//     color: colors.darkGray,
//     fontWeight: 'bold',
//     fontSize: 16,
//     borderRadius: 6,
//     textAlign: 'center',
//   },
//   h2: {
//     color: colors.darkGray,
//     fontWeight: 'bold',
//     fontSize: 18,
//     textAlign: 'center',
//   },
//   strong: { fontWeight: 'bold', color: 'rgba(3, 3, 3, 0.08)' },
//   em: { fontStyle: 'italic' },
//   li: { fontSize: 14, color: 'gray', marginLeft: 10, marginBottom: 3 },
//   a: { color: 'blue', textDecorationLine: 'underline' },
// };

// // Arrow button component
// const ArrowButton = memo(({ direction, onPress, disabled }) => {
//   const Icon = direction === 'left' ? LeftIcon : RightIcon;
//   return (
//     <TouchableOpacity
//       style={[styles.arrowButton, direction === 'left' ? styles.leftArrow : styles.rightArrow]}
//       onPress={onPress}
//       disabled={disabled}
//     >
//       <Icon width={25} height={25} />
//     </TouchableOpacity>
//   );
// });

// // Slide item component
// const SlideItem = memo(({ item, expanded, onToggleExpand }) => {
//   const plainText = stripHtmlTags(item.description || item.details);
   
//   const initialLength = 200;

//   const showReadMore = plainText.length > initialLength;
//   const displayText = expanded ? plainText : plainText.substring(0, initialLength);

//   return (
//     <View style={styles.slideItem}>
//       <Image
//         source={{ uri: item.image || 'https://via.placeholder.com/400x200?text=No+Image' }}
//         style={styles.sliderImage}
//       />
//       <View style={styles.sliderContent}>
//         <Text style={styles.sliderTitle}>{item.title}</Text>

//         <View style={styles.descriptionContainer}>
//           <Text style={styles.descriptionText}>
//             {displayText}
//             {!expanded && showReadMore ? '...' : ''}
//           </Text>
//         </View>

//         {/* {showReadMore && (
//           <TouchableOpacity
//             onPress={() => onToggleExpand(item.id)}
//             style={styles.readMoreBtn}
//           >
//             <Text style={styles.readMoreBtnText}>
//               {expanded ? 'Read Less' : 'Read More'}
//             </Text>
//           </TouchableOpacity>
//         )} */}
//       </View>
//     </View>
//   );
// });
// export default function FamousFoodCarousel({ title = '', data = [] }) {
//   if (!data.length) return null;

//   const carouselRef = useRef(null);
//   const progress = useSharedValue(0);
//   const [currentIndex, setCurrentIndex] = useState(0);
//   const [expandedClicks, setExpandedClicks] = useState({});

//   const toggleExpand = useCallback((itemId, isFullyExpanded) => {
//     setExpandedClicks(prevState => {
//       if (isFullyExpanded) {
//         return { ...prevState, [itemId]: 0 };
//       }
//       const currentClicks = prevState[itemId] || 0;
//       return { ...prevState, [itemId]: currentClicks + 1 };
//     });
//   }, []);

//   const renderItem = useCallback(({ item }) => (
//     <SlideItem
//       item={item}
//       expandedClicks={expandedClicks}
//       onToggleExpand={toggleExpand}
//     />
//   ), [expandedClicks, toggleExpand]);

//   return (
//     <View style={styles.container}>
//       <View style={styles.titleWrapper}>
//         <RenderHTML
//           contentWidth={width}
//           source={{
//             html: title || `<h2>📍Famous Foods</h2>`,
//           }}
//           tagsStyles={baseTagStyles}
//         />
//       </View>

//       <View style={styles.sliderSection}>
//         <Carousel
//          vertical={false}
//          scrollEnabled={false}
//           ref={carouselRef}
//           data={data}
//           loop={false}
//           width={width}
//           height={330} // Reduced height
//           scrollAnimationDuration={500}
//           onProgressChange={progress}
//           onSnapToItem={setCurrentIndex}
//           renderItem={renderItem}
//           style={styles.carouselContainer}
//              modeConfig={{
//                     parallaxScrollingScale: 0.9,
//                     parallaxScrollingOffset: 50,
//                 }}
//         />

//         <ArrowButton
//           direction="left"
//           onPress={() => carouselRef.current?.prev()}
//           disabled={currentIndex === 0}
//         />
//         <ArrowButton
//           direction="right"
//           onPress={() => carouselRef.current?.next()}
//           disabled={currentIndex === data.length - 1}
//         />
//       </View>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     marginVertical: 10,
//     marginHorizontal:0,
//     justifyContent:"center"
//   },
//   titleWrapper: {
//     marginBottom: 10,
//     paddingHorizontal: 20,
//     marginTop: 0,
//   },
//   sliderSection: {
//     position: 'relative',
//   },
//   carouselContainer: {
//     width: '100%',
//     alignItems: 'center',
//     justifyContent: 'center',
//     padding: 10,
//   },
//   arrowButton: {
//     position: 'absolute',
//     top: '50%',
//     transform: [{ translateY: -25 }],
//     width: 50,
//     height: 50,
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: colors.white,
//     borderRadius: 25,
//     elevation: 5,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.25,
//     shadowRadius: 3.84,
//     zIndex: 10,
//   },
//   leftArrow: {
//     left: 5,
//   },
//   rightArrow: {
//     right: 5,
//   },
//   slideItem: {
//     flex: 1,
//     backgroundColor: 'white',
//     borderRadius: 10,
//     marginHorizontal: 10,
//     overflow: 'hidden',
//     elevation: 2,
//     marginBottom: 10,
//     flexDirection: 'column',
//   },
//   sliderImage: {
//     width: '100%',
//     height: 160,
//     resizeMode: 'cover',
//   },
//   sliderContent: {
//     padding: 15,
//     flex: 1,
//   },
//   sliderTitle: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     color: colors.black,
//     marginBottom: 5,
//     textAlign: 'center',
//   },
//   descriptionContainer: {
//     paddingHorizontal: 0,
//   },
//   descriptionText: {
//     fontSize: 14,
//     lineHeight: 18,
//     marginTop: 5,
//     color: colors.gray,
//   },
//   readMoreBtn: {
//     marginTop: 5,
//     alignSelf: 'flex-start',
//   },
//   readMoreBtnText: {
//     color: colors.green,
//     fontWeight: 'bold',
//   },
// });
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
