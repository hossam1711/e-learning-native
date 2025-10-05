import React from 'react';
import { View } from 'react-native';
import { Text, Button, IconButton } from 'react-native-paper';
import LottieView from 'lottie-react-native';
import { onboardingStyles as styles, colors } from './onboardingStyles';

const Onboarding4 = ({ navigation }) => {
  return (
    <View style={[styles.container, { backgroundColor: colors.onboarding4 }]}>
      <IconButton
        icon="arrow-left"
        size={24}
        iconColor={colors.primary}
        onPress={() => navigation.goBack()}
        style={styles.backButton}
      />
      {/* Lottie Animation from local file */}
      <View style={styles.animationContainerWithPadding}>
        <LottieView
          source={require('../../assets/animations/onboarding4.json')}
          autoPlay
          loop
          style={styles.smallAnimation}
        />
      </View>
      <View style={styles.textContainerCentered}>
        <Text style={styles.title} variant="headlineMedium">
          Join Edu Hub To{'\n'}KickStart Your Lesson
        </Text>
        <Text style={styles.description} variant="bodyMedium">
          Lorem ipsum dolor sit amet a{'\n'}aconsectetur. Ut proin accumsan be
        </Text>
      </View>
      <View style={styles.bottomContainer}>
        <View style={styles.pagination}>
          <View style={styles.dot} />
          <View style={styles.dot} />
          <View style={styles.dot} />
          <View style={[styles.dot, styles.activeDot]} />
        </View>
        <Button
          mode="contained"
          onPress={() => navigation.navigate('Login')}
          style={styles.signInButton}
          contentStyle={styles.buttonContent}
          labelStyle={styles.buttonText}
        >
          SIGN IN
        </Button>
        <Button
          mode="outlined"
          onPress={() => navigation.navigate('Register')}
          style={styles.signUpButton}
          contentStyle={styles.buttonContent}
          labelStyle={styles.signUpButtonText}
        >
          SIGN UP
        </Button>
      </View>
    </View>
  );
};
export default Onboarding4;