import React, { useEffect, useState } from 'react';
import {  View,  Text,  StyleSheet,  FlatList,  TouchableOpacity,  ScrollView,  Dimensions,  Image} from 'react-native';
import FastImage from 'react-native-fast-image';
import Header from '../components/Header';
import ForwardIcon from '../assets/images/forwardIcon.svg';
import colors from '../constants/colors';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchAllPosts, selectAllPosts,  selectBlogsLoading,  selectBlogsError,} from '../redux/slices/BlogSlice';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';
import FooterTabs from '../components/FooterTabs';
import NetInfo from '@react-native-community/netinfo';
import NoInternetMessage from '../components/NoInternetMessage';
const { width } = Dimensions.get('window');
const ITEMS_PER_LOAD = 5;
const Blogs = ({ navigation }) => {
  const dispatch = useDispatch();
  const allPosts = useSelector(selectAllPosts);
  const loading = useSelector(selectBlogsLoading);
  const [isConnected, setIsConnected] = useState(true);
  const error = useSelector(selectBlogsError);
  const [visibleOtherBlogsCount, setVisibleOtherBlogsCount] = useState(ITEMS_PER_LOAD);
  const topBlogs = allPosts?.slice(0, 6);
  const otherBlogs = allPosts?.slice(6);
  const displayedOtherBlogs = otherBlogs?.slice(0, visibleOtherBlogsCount);
    useEffect(() => {
    const unsubscribe = NetInfo.addEventListener(state => {
      setIsConnected(state.isConnected);
    });
    return () => {
      unsubscribe();
    };
  }, []);
  useEffect(() => {
    dispatch(fetchAllPosts());
  }, [dispatch]);
if (loading || !allPosts) {
    return renderSkeleton();
  }
   function renderSkeleton() {
    return (
      <View style={styles.container}>
        <ScrollView style={styles.container}>
          <View style={styles.sectionHeader}>
            <View style={styles.topTextView}>
              <SkeletonPlaceholder borderRadius={8}>
                <View style={styles.banner} />
                <View style={styles.section}>
                  <SkeletonPlaceholder.Item width={'60%'} height={25} marginBottom={10} marginTop={20} />
                  <SkeletonPlaceholder.Item width={'100%'} height={405} marginBottom={10} />
                </View>
              </SkeletonPlaceholder>
            </View>
          </View>
        </ScrollView>
      </View>
    );
  }
  const hasMoreBlogs = otherBlogs?.length > visibleOtherBlogsCount;
  const handleLoadMore = () => {
    setVisibleOtherBlogsCount(prev => prev + ITEMS_PER_LOAD);
  };


  const renderBlogItem = ({ item }) => (
    <TouchableOpacity
      key={item.id}
      style={[styles.card]}
      onPress={() => navigation.navigate('TopComments', { postId: item.id })} >
      <View style={styles.blogCardOther}>
        <FastImage source={{ uri: item.banner }} style={styles.blogImagee} />
        <View style={styles.blogInfo}>
          <Text style={styles.topBlogTitle}>{item.title}</Text>
          <Text style={styles.blogMetaV}  numberOfLines={4} ellipsizeMode="tail">{item.intro}</Text>

          <Text style={styles.blogMetaP}>{item.publish_date} | Latest Blog</Text>
        </View>
      </View>
    </TouchableOpacity>
  );


  return (
    <>
      {!isConnected ? (
        <View style={styles.noInternetView}>
          <NoInternetMessage />
        </View>
      ) : (
        <>
          <Header title="Blogs" showNotification={true} navigation={navigation} />
          <ScrollView style={styles.container}>
            <View style={styles.sectionHeader}>
              <View style={styles.topTextView}>
                <Image style={styles.locationIcon} source={require('../assets/images/LocationIcon.png')} />
                <Text style={styles.sectionTitle}> Top Blog Posts</Text>
              </View>
            </View>
            <View style={styles.topblogView}>
              <FlatList
                data={topBlogs}
                keyExtractor={(item) => item.id.toString()}
                horizontal
                showsHorizontalScrollIndicator={false}
                renderItem={({ item }) => (
                  <TouchableOpacity
                    key={item.id}
                    style={styles.cardTop}
                    onPress={() => navigation.navigate('TopComments', { postId: item.id })}
                  >
                    <View style={styles.topBlogCard}>
                      <View style={styles.imageWrapper}>
                        <FastImage source={{ uri: item.banner }} style={styles.topBlogImage}>
                          <ForwardIcon style={styles.forwardIcon} />
                        </FastImage>
                      </View>
                      <Text style={[styles.topBlogTitle,{paddingHorizontal:10}]} numberOfLines={2}>{item.title}</Text>
                      <Text style={[styles.blogMetaP,{paddingHorizontal:10}]}>{item.publish_date} | Latest Blog</Text>
                    </View>
                  </TouchableOpacity>
                )}
              />
            </View>
            <View style={styles.viriksonHoliday}>
              <Image style={styles.locationIcon} source={require('../assets/images/LocationIcon.png')} />
              <Text style={styles.sectionTitle}> Virikson Holidays Blogs</Text>
            </View>
            <View style={{ alignContent:"center",padding:10}}>
              <FlatList
                data={displayedOtherBlogs}
                keyExtractor={(item) => item.id.toString()}
                renderItem={renderBlogItem}
            ListFooterComponent={
    hasMoreBlogs ? (
      <TouchableOpacity
        onPress={handleLoadMore}
        style={styles.loadMoreButton}
      >
        <Text style={styles.loadMoreButtonText}>Load More</Text>
      </TouchableOpacity>
    ) : null
  }
                scrollEnabled={false} 
              />
            </View>
            <View style={{height:100}}/>
          </ScrollView>
          <FooterTabs/>
        </>
      )}
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
    paddingBottom: 120
  },
  noInternetView: {
 flex: 1, 
 justifyContent: 'center',
  alignItems: 'center' }, 

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 10,
    marginTop: 20,
  },
  topblogView: {
    paddingVertical: 6,
    paddingHorizontal: 8,
    height: 270
  },
  topTextView: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10
  },
  locationIcon: {
    width: 20,
    height: 20,
  },
  viriksonHoliday: {
    flexDirection: 'row',
    marginTop: 20,
    paddingHorizontal: 8,
   
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.black,
  },
  seeAll: {
    fontSize: 14,
    color: colors.gray,
  },
  cardTop: {
    marginRight: 8,
  },
  card:{
    textAlign:"center",
    marginLeft:1,
    width:'99%',
    overflow:"hidden"
  },
   topBlogCard: {
    width: width * 0.8,
    backgroundColor: 'white',
    borderRadius: 22,
    paddingBottom: 30,
    height: 255,
    
  },
  imageWrapper: {
    height: 180,
    overflow: 'hidden',
    // borderTopLeftRadius: 22,
    // borderTopRightRadius: 22,
  },
  topBlogImage: {
    width: '100%',
    height: '100%',
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
  },
  forwardIcon: {
    margin: 10,
    top:0,
    position:"absolute"
  },
  topBlogTitle: {
    fontSize: 13,
    fontWeight: '500',
    marginTop: 2,
    color: colors.black,
    lineHeight: 18,
    minHeight: 36,
  },
  blogMetaP: {
    fontSize: 10,
    color: colors.gray,
    marginTop: 1,
    paddingHorizontal: 2,
  },
  blogMetaV: {
    fontSize: 10,
    color: colors.gray,
    marginTop: 1,
  },
  description: {
    fontSize: 13,
    color: colors.gray,
    marginVertical: 10,
    paddingHorizontal: 4,
  },
   blogCardOther: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    borderRadius: 10,
    marginVertical: -5,
    padding: 4,
     shadowColor: 'rgba(181, 181, 216, 0.18)',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
     height: 130,
  },
  blogImagee: {
    marginTop:2,
    width: 130,
    height: 110,
    // borderRadius: 5,
  },
  blogInfo: {
    flex: 1,
    paddingLeft: 10,
    justifyContent: 'flex-start',
     flexShrink: 1,
  },
  blogTitleOther: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.black,
  },
  blogDescOther: {
    fontSize: 12,
    color: colors.gray,
    marginVertical: 2,
  },
  blogMetaOther: {
    fontSize: 10,
    fontWeight: '400',
    color: colors.gray,
  },
  loadMoreButton: {
    backgroundColor: colors.black,
    paddingVertical: 12,
    paddingHorizontal: 60,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginVertical: 10,

  },
  loadMoreButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  errorText: {
    fontSize: 16,
    color: colors.danger,
    textAlign: 'center',
    marginBottom: 10,
  },
  retryButton: {
    backgroundColor: colors.primary,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  retryButtonText: {
    color: colors.white,
    fontSize: 14,
    fontWeight: 'bold',
  },
});
export default Blogs;