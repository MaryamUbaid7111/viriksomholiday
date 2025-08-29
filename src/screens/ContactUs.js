
import React, { useState,useEffect,useRef } from 'react';
import DateTimePicker from '@react-native-community/datetimepicker';
import {
  View,
  TextInput,
  StyleSheet,
  ScrollView,
  Text,
  SafeAreaView,
  TouchableOpacity,
  Image,
  Platform,
    Modal,
    Linking,
} from 'react-native';
 import CrossIcon from '../assets/images/CloseButton.svg';
import Header from '../components/Header';
import api from '../api/axios';
import GreenTick from '../assets/images/GreenTick.svg';
import colors from '../constants/colors';
import FooterTabs from '../components/FooterTabs';
import NetInfo from '@react-native-community/netinfo';
import NoInternetMessage from '../components/NoInternetMessage';
import WhiteHomeModal from '../assets/images/WhiteHomeModal.svg';
const ContactUs = ({ navigation }) => {
 const [isModalVisible, setModalVisible] = useState(false);
const [modalMessage, setModalMessage] = useState('');
const [modalTitle, setModalTitle] = useState('');
const hasShownModalRef = useRef(false);
const modalTimerRef = useRef(null);
  const [firstname, setFirstname] = useState('');
  const [lastname, setLastname] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [timeToCall, setTimeToCall] = useState('');
  const [departureDate, setDepartureDate] = useState('');
  const [returnDate, setReturnDate] = useState('');
  const [showDeparturePicker, setShowDeparturePicker] = useState(false);
  const [showReturnPicker, setShowReturnPicker] = useState(false);
  const [showAirportDropdown, setShowAirportDropdown] = useState(false);
  const [selectedAirport, setSelectedAirport] = useState('');
  const airportOptions = ['Lahore', 'Karachi', 'Islamabad', 'Multan', 'Peshawar'];
  const [showChildDropdown, setShowChildDropdown] = useState(false);
  const [showAdultDropdown, setShowAdultDropdown] = useState(false);
  const [selectedChild, setSelectedChild] = useState('');
  const [selectedAdult, setSelectedAdult] = useState('');
  const [isChecked, setIsChecked] = useState(false);
  const childOptions = ['0', '1', '2', '3', '4', '5'];
  const adultOptions = ['1', '2', '3', '4', '5', '6'];
  const [showPriceDropdown, setShowPriceDropdown] = useState(false);
  const [selectedPrice, setSelectedPrice] = useState('');
  const [bestTime, setBestTime] = useState('');
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [isConnected, setIsConnected] = useState(true);
  
  // Local state for API handling
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [response, setResponse] = useState(null);

    useEffect(() => {
        const unsubscribe = NetInfo.addEventListener(state => {
            setIsConnected(state.isConnected);
        });
        return () => {
            unsubscribe();
        };
    }, []);
  const formatTime = (date) => {
    let hours = date.getHours();
    let minutes = date.getMinutes();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12 || 12; 
    minutes = minutes < 10 ? '0' + minutes : minutes;
    return `${hours}:${minutes} ${ampm}`;
  };
  const priceOptions = ['£ 3000.00/pp', '£ 5000.00/pp', '£ 7000.00/pp', '£ 10000.00/pp'];
  
  const [errors, setErrors] = useState({});
  const handleTimeChange = (event, selectedTime) => {
    setShowTimePicker(false);
    if (selectedTime) {
      const formatted = formatTime(selectedTime);
      setBestTime(formatted);
      setTimeToCall(formatted);
      setErrors(errors => ({ ...errors, timeToCall: undefined }));
    }
  };
    const handleModalClose = () => {
    setModalVisible(false);
    hasShownModalRef.current = false;
    // Clear local state instead of Redux
    setResponse(null);
    setError(null);
  };

  // Clear form submission state when component unmounts
  useEffect(() => {
    return () => {
      setResponse(null);
      setError(null);
      setLoading(false);
    };
  }, []);

useEffect(() => {
  if (response && hasShownModalRef.current==false) {
    hasShownModalRef.current = true;
    setModalTitle('Success!');
    setModalMessage('Your form has been submitted successfully.');
    setTimeout(() => {
      setModalVisible(true);
    }, 1000);
    
    // Clear the form fields after successful submission
    setFirstname('');
    setLastname('');
    setEmail('');
    setPhone('');
    setSubject('');
    setMessage('');
    setBestTime('');
    setTimeToCall('');
    setErrors({});

  } else if (error && hasShownModalRef.current==false) {
    hasShownModalRef.current = true;
    setModalTitle('Error!');
    setModalMessage(error || 'Something went wrong. Please try again.');
    setTimeout(() => {
      setModalVisible(true);
    }, 1000);
  }
 
  
}, [response, error]);

  // Reset flag when component mounts
  useEffect(() => {
    hasShownModalRef.current = false;
  }, []);

  // Email validation function
  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleSubmit = async () => {
    // Validate fields
    const newErrors = {};
    if (!firstname.trim()) newErrors.firstname = 'First name is required.';
    if (!lastname.trim()) newErrors.lastname = 'Last name is required.';
    if (!email.trim()) {
      newErrors.email = 'Email is required.';
    } else if (!validateEmail(email)) {
      newErrors.email = 'Please enter a valid email address.';
    }
    if (!phone.trim()) newErrors.phone = 'Phone number is required.';
    if (!timeToCall.trim()) newErrors.timeToCall = 'Best time to call is required.';
    if (!subject.trim()) newErrors.subject = 'Subject is required.';
    if (!message.trim()) newErrors.message = 'Message is required.';
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    const payload = {
      page_type: 'contact_form',
      firstname,
      lastname,
      email,
      phone,
      time_to_call: timeToCall,
      subject,
      message,
    };

    try {
      setLoading(true);
      setError(null);
      setResponse(null);
      
      const res = await api.post('enquire_form', payload);
      console.log('Enquiry Form Response:::::::::::::', res.data);
      setResponse(res.data);
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.response?.data?.error || err.message;
      setError(errorMessage);
      console.error('Enquiry Form Error:', errorMessage);
    } finally {
      setLoading(false);
    }
  };
  return (
    <SafeAreaView style={styles.container}>
       {!isConnected ? (
       <View style={styles.noInternetView}>
          <NoInternetMessage />
        </View>
      ) : (
        <>
      <Header title="Contact Us" showNotification={true} navigation={navigation} />
       <ScrollView contentContainerStyle={styles.scrollViewContent}>
      <View style={styles.pakageViewB}>
        {/* <Text style={styles.sectionTitleFoodB}>Contact US</Text> */}
        <Text style={styles.textStyle}>If you need personal assistance, fill the form below, we will reply back to you asap!</Text>
      </View>
        {/* Form Fields */}
        <Text style={styles.label}>First Name</Text>
        <TextInput
          style={styles.input}
          placeholder="First Name Here"
          placeholderTextColor={colors.placeholderText}
          value={firstname}
          onChangeText={text => { setFirstname(text); setErrors(errors => ({ ...errors, firstname: undefined })); }}
        />
        {errors.firstname && <Text style={{ color: 'red', marginBottom: 4 }}>{errors.firstname}</Text>}
        <Text style={styles.label}>Last Name</Text>
        <TextInput
          style={styles.input}
          placeholder="Last Name Here"
          placeholderTextColor={colors.placeholderText}
          value={lastname}
          onChangeText={text => { setLastname(text); setErrors(errors => ({ ...errors, lastname: undefined })); }}
        />
        {errors.lastname && <Text style={{ color: 'red', marginBottom: 4 }}>{errors.lastname}</Text>}
        <Text style={styles.label}>Email Account</Text>
        <TextInput
          style={styles.input}
          placeholder="Your Email Address Here"
          placeholderTextColor={colors.placeholderText}
          keyboardType="email-address"
          value={email}
          onChangeText={text => { setEmail(text); setErrors(errors => ({ ...errors, email: undefined })); }}
        />
        {errors.email && <Text style={{ color: 'red', marginBottom: 4 }}>{errors.email}</Text>}
        <Text style={styles.label}>Phone Number</Text>
        <TextInput
          style={styles.input}
          placeholder="Your Phone Number Here"
          placeholderTextColor={colors.placeholderText}
          keyboardType="phone-pad"
          value={phone}
          onChangeText={text => { setPhone(text); setErrors(errors => ({ ...errors, phone: undefined })); }}
        />
        {errors.phone && <Text style={{ color: 'red', marginBottom: 4 }}>{errors.phone}</Text>}
        {/* Time Availability */}
        <Text style={styles.label}>Best Time To Call You</Text>
        <TouchableOpacity onPress={() => setShowTimePicker(true)}>
          <View style={styles.dateInputContainer}>
            <TextInput
              style={styles.dateInputField}
              placeholder="e.g. 04:00 AM"
              placeholderTextColor={colors.placeholderText}
              value={bestTime}
              editable={false}
            />
          </View>
        </TouchableOpacity>
        {errors.timeToCall && <Text style={{ color: 'red', marginBottom: 4 }}>{errors.timeToCall}</Text>}
        {showTimePicker && (
          <DateTimePicker
            mode="time"
            value={new Date()}
            display={Platform.OS === 'ios' ? 'spinner' : 'default'}
            onChange={handleTimeChange}
          />
        )}
        {/* Subject Field */}
        <Text style={styles.label}>Subject</Text>
        <View style={{ position: 'relative', marginBottom: 10 }}>
          <View style={styles.dropdownContainer}>
            <TextInput
              style={styles.dropdownInputField}
              placeholder="Subject"
              placeholderTextColor={colors.placeholderText}
              value={subject}
              onChangeText={text => { setSubject(text); setErrors(errors => ({ ...errors, subject: undefined })); }}
            />
          </View>
        </View>
        {errors.subject && <Text style={{ color: 'red', marginBottom: 4 }}>{errors.subject}</Text>}
        {/* Message Field */}
        <Text style={styles.label}>Your Message</Text>
        <TextInput
          style={[styles.input, { height: 100, textAlignVertical: 'top' }]}
          placeholder="Short Description about what your query is about?"
          placeholderTextColor={colors.placeholderText}
          multiline
          value={message}
          onChangeText={text => { setMessage(text); setErrors(errors => ({ ...errors, message: undefined })); }}
        />
        {errors.message && <Text style={{ color: 'red', marginBottom: 4 }}>{errors.message}</Text>}
        {/* Loading/Error/Success States */}
        {loading && <Text style={{ color: 'blue', textAlign: 'center' }}>Submitting...</Text>}
        {error && <Text style={{ color: 'red', textAlign: 'center' }}>{error}</Text>}
        {response && <Text style={{ color: 'green', textAlign: 'center' }}>Submitted successfully!</Text>}
        {/* Submit Button */}
        <TouchableOpacity
          style={[
            styles.buttonContainer,
            { backgroundColor: colors.black }
          ]}
          onPress={handleSubmit}
          disabled={loading}
        >
          <Text style={styles.buttonText}>Submit Enquiry</Text>
        </TouchableOpacity>
          {/* --- Popup Modal --- */}
    
{/* <Modal
  animationType="fade"
  transparent={true}
  visible={isModalVisible} // Controlled by local state
  onRequestClose={handleModalClose}
>
  <View style={styles.centeredView}>
    <View style={styles.modalView}>
      <Text style={[styles.modalTitle, { color: error ? 'red' : 'green' }]}>{modalTitle}</Text>
      <Text style={styles.modalText}>{modalMessage}</Text>
    </View>
  </View>
</Modal> */}

<Modal
  animationType="fade"
  transparent={true}
  visible={isModalVisible}
  onRequestClose={handleModalClose}
>
  <View style={styles.centeredView}>

    {/* ❌ Cross fixed top-right of screen */}
    <TouchableOpacity
      style={styles.closeIconWrapper}
      onPress={handleModalClose}
    >
      <CrossIcon height={28} width={28} />
    </TouchableOpacity>

    {/* Modal Box */}
    <View style={styles.modalView}>
      <GreenTick height={40} width={40} style={{ marginBottom: 20 }} />

      <Text style={styles.titleTextModal}>{modalTitle || 'Thank You!'}</Text>

      <Text style={styles.descriptionTextModal}>
        {modalMessage ||
          "Your request has been submitted successfully. We'll contact you within "}
        <Text style={styles.highlightText}>24 hours</Text>. For faster assistance, call{' '}
        <Text style={styles.phoneNumber}>0203 745 5788</Text>.
      </Text>
      <TouchableOpacity
        style={styles.buttonModal}
        onPress={() => {
          setModalVisible(false);
          // setHasShownModal(false);
          setResponse(null);
          setError(null);
          hasShownModalRef.current = false;
          setModalVisible(false);
          setTimeout(() => {
            navigation.navigate('HomeScreen');
          }, 1000);
        }}
      >
        <WhiteHomeModal height={16} width={16} style={{ marginRight: 8 }} />
        <Text style={styles.buttonTextModal}>Back To Home</Text>
      </TouchableOpacity>
    </View>
  </View>
</Modal>


        {/* Contact Info Section */}
        <View style={styles.contactInfoSection}>
          <View style={styles.contactInfoHeader}>
            <Text style={styles.contactInfoHeaderIcon}>⚠️</Text> 
            <Text style={styles.contactInfoHeaderText}>Contact Info</Text>
          </View>
          {/* Call Now */}
          <View style={styles.contactInfoRow}>
            <Image  style={styles.contactInfoIconRed} source={require('../assets/images/redphoneicon.png')}/>
            <View style={styles.contactInfoTextContainer}>
              <Text style={styles.contactInfoLabel}>Call Now</Text>
              <Text style={styles.contactInfoValue}>+442 020 3820 0065</Text>
            </View>
            <TouchableOpacity style={styles.callStrapButton} onPress={() => Linking.openURL('tel:02080382020')}>
              <Text style={styles.callStrapButtonText} >Call</Text>
            </TouchableOpacity>
          </View>
          {/* Email */}
          <View style={styles.contactInfoRow}>
               <Image  style={styles.contactInfoIconRed} source={require('../assets/images/emaildot.png')}/>
            <View style={styles.contactInfoTextContainer}>
              <Text style={styles.contactInfoLabel}>Email</Text>
              <Text style={styles.contactInfoValue}>quotes@viriksonholidays.co.uk</Text>
            </View>
            <TouchableOpacity style={styles.callStrapButton} onPress={() => Linking.openURL('mailto:quotes@viriksonholidays.co.uk?subject=Inquiry Form Submission&body=Please find the details below:\n\nFirst Name: \nLast Name: \nEmail: \nPhone: \nSubject: \nMessage: ')}>
              <Text style={styles.callStrapButtonText} >Strap</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.contactInfoRow}>
            <Image style={styles.contactInfoIconRed} source={require('../assets/images/LocationIcon.png')}/>
            <View style={styles.contactInfoTextContainer}>
              <Text style={styles.contactInfoLabel}>London Office:</Text>
              <Text style={styles.contactInfoValue}>13 Station Road, London, SE25 5AH,{"\n"}
                 United Kingdom</Text>
            </View>
          </View>
          {/* Manchester Office */}
          <View style={styles.contactInfoRow}>
            <Image style={styles.contactInfoIconRed} source={require('../assets/images/LocationIcon.png')}/>
            <View style={styles.contactInfoTextContainer}>
              <Text style={styles.contactInfoLabel}>Manchester Office:</Text>
              <Text style={styles.contactInfoValue}>Suite # 4.10,Purple Zone,Universal{"\n"}Square,Devonshire St N, Manchester M12 {"\n"}6JH,United Kingdom</Text>
            </View>
          </View>
              </View>
          {/* Opening Hours */}
          <View style={[styles.contactInfoSection,{marginTop:20}]}>
            <View style={styles.openingHoursHeader}>
              <Text style={styles.contactInfoIcon}>⏰</Text> {/* Clock icon placeholder */}
              <Text style={styles.openingHoursTitle}>Opening Hours</Text>
            </View>
            <View style={styles.openingHoursRow}>
              <Text style={styles.openingHoursDay}>Monday - Saturday</Text>
              <View style={styles.openingHoursTimeContainer}>
                <Text style={styles.openingHoursTime}>10:00 - 19:00</Text>
              </View>
            </View>
            <View style={styles.openingHoursRow}>
              <Text style={styles.openingHoursDay}>Sunday</Text>
              <View style={[styles.openingHoursTimeContainer, styles.closedTimeContainer]}>
                <Text style={[styles.openingHoursTime, styles.closedTimeText]}>Closed</Text>
              </View>
            </View>
          </View>
      </ScrollView>
      <FooterTabs/>
        </>
       )}
    </SafeAreaView>
  );
};
const styles = StyleSheet.create({
  closeIconWrapper: {
  position: 'absolute',
  top: 40,        // adjust for SafeArea / status bar
  right: 20,
  zIndex: 9999,
  // backgroundColor: 'rgba(0,0,0,0.6)',
  padding: 8,
  borderRadius: 20,
},

  Modalcontainer: {
    flex: 1,
 backfaceVisibility:'hidden'
  },
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)', 
  },
  modalView: {
    width: '85%',
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 25,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 5,
    elevation: 5,
  },
  titleTextModal: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
    textAlign: 'center',
  },
  descriptionTextModal: {
    fontSize: 16,
    color: '#555',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 25,
  },
  highlightText: {
    fontWeight: 'bold',
    color: '#E6B26A',
  },
  phoneNumber: {
    fontWeight: 'bold',
    color: '#E6B26A',
    textDecorationLine: 'underline',
  },
  buttonModal: {
    flexDirection: 'row',
    backgroundColor: '#C28D3E',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 25,
    alignItems: 'center',
  },
  buttonTextModal: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
    sectionTitleFoodB: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 5,
    marginTop:10,
    color: 'black',
    textAlign: "center",
     flexDirection: "row",
    paddingHorizontal: 20,
    paddingVertical: 8,
    backgroundColor: '#01BE9E14',
    borderRadius: 10,
    justifyContent: "center",
    alignSelf: 'center',
    width: '95%',
  },

  checkmarkIcon: {
    fontSize: 30,
  },
  titleText: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 15,
    color: '#333',
  },
  descriptionText: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 25,
    lineHeight: 24,
    color: '#555',
  },

  container: {
    flex: 1,
    backgroundColor: colors.background,
   
  },
  noInternetView:
    {flex: 1, 
      justifyContent: 'center',
       alignItems: 'center' }, 
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 10,
    marginTop: 10,
    paddingVertical: 20,
  },
  headerIcons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconButton: {
    marginLeft: 10,
    padding: 6,
    backgroundColor: '#ffffff',
    borderRadius: 10,
    shadowColor: 'gray',
    elevation: 5,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginLeft: 10,
  },
  pakageViewB: {
marginTop:5,
    paddingHorizontal: 5,
    textAlign: "center",
    justifyContent: "center",
    alignSelf: 'center',
    width: '95%',
    marginBottom: 10,
    lineHeight:5
  },
  textStyle: {
    fontSize: 13,
    fontWeight: '400',
    textAlign: "center",
    color: colors.secondaryText
  },
  scrollViewContent: {
    padding: 10,
    paddingBottom: 80, 
  },
  label: {
    fontSize: 14,
    fontWeight: '400',
    color: colors.primaryText,
    marginBottom: 8,
    marginTop: 15, 
  },
  input: {
    width: '100%',
    height: 42,
    borderRadius: 4,
    paddingHorizontal: 10,
    backgroundColor: colors.inputBackground,
    fontSize: 12,
    color: colors.primaryText,
  },
  dateInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    height: 42,
    borderRadius: 4,
    backgroundColor: colors.inputBackground,
    paddingHorizontal: 10,
  },
  dateInputField: {
    flex: 1,
    backgroundColor: 'transparent',
    height: '100%',
    paddingHorizontal: 0,
    fontSize: 12,
    color: colors.primaryText,
  },
  dropdownContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    height: 42,
    borderRadius: 4,
    backgroundColor: colors.inputBackground,
    paddingHorizontal: 10,
  },
  dropdownInputField: {
    flex: 1,
    backgroundColor: 'transparent',
    height: '100%',
    paddingHorizontal: 0,
    fontSize: 12,
    color: colors.primaryText,
  },
  buttonContainer: {
    backgroundColor: colors.primary, 
    borderRadius: 8,
    paddingVertical: 15,
    alignItems: 'center',
    marginTop: 30,
    marginBottom: 20,
  },
  buttonText: {
    color: colors.buttonText,
    fontSize: 14,
    fontWeight: '600',
  },

  contactInfoSection: {
    marginTop: 8,
    backgroundColor: colors.background, 
    borderRadius: 10,
    overflow: 'hidden', 
     borderWidth: 1,
     borderColor: colors.border,
     shadowColor: colors.shadow, 
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1, 
    shadowRadius: 45,
    elevation: 5, 
  },
  contactInfoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.infoHeaderBackground, 
    paddingVertical: 12,
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  contactInfoHeaderIcon: {
    fontSize: 18,
    marginRight: 10,
  },
  contactInfoHeaderText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.primaryText,
  },
  contactInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  contactInfoIcon: {
    fontSize: 18, 
    marginRight: 15,
    width: 25, 
    textAlign: 'center'
  },
contactInfoIconRed:{
  height:20,
  width:20,
  textAlign:"center",
  marginRight:20
},
  contactInfoLabel: {
    fontSize: 14,
    color: colors.primaryText,
    marginBottom: 2,
     fontWeight: '500',
  },
  contactInfoValue: {
    fontSize: 12,
    color: colors.primaryText,
    fontWeight: '400',
  },
  callStrapButton: {
    backgroundColor: colors.callStrapButtonBackground,
    borderRadius: 5,
    paddingVertical: 8,
    paddingHorizontal: 15,
    marginLeft:"auto"
  },
  callStrapButtonText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.callStrapButtonText,
  },
  openingHoursSection: {
    marginTop: 20, 
    backgroundColor: colors.background,
    borderRadius: 10,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
  },
  openingHoursHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.infoHeaderBackground,
    paddingVertical: 12,
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  openingHoursTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.primaryText,
  },
  openingHoursRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  openingHoursDay: {
    fontSize: 12,
    fontWeight:"400",
    color: '#888888',
  },
  openingHoursTimeContainer: {
    backgroundColor: colors.openingHoursTimeContainerBackground,
    borderRadius: 5,
    paddingVertical: 5,
    paddingHorizontal: 10,
  },
  openingHoursTime: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.openingHoursTime, 
  },
  closedTimeContainer: {
    backgroundColor: colors.closedTimeContainerBackground,
  },
  closedTimeText: {
    color: colors.closedTimeText, 
  },
  locationContainer:{ 
       marginTop: 20,
    backgroundColor: colors.background, 
    borderRadius: 10,
    overflow: 'hidden', 
    borderWidth: 1,
    borderColor: colors.border},
    
  textStyleButton: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
  },
});

export default ContactUs;



