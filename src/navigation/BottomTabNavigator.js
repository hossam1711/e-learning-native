import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StyleSheet, View, Platform, Text, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import HomeScreen from '../screens/Home/HomeScreen';
import FavoritesScreen from '../screens/Home/FavoritesScreen';
import CourseListScreen from '../screens/Courses/CourseListScreen';
import ProfileScreen from '../screens/Home/ProfileScreen';

const Tab = createBottomTabNavigator();
const { width } = Dimensions.get('window');

const BottomTabNavigator = () => {
  const isWeb = Platform.OS === 'web';

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: [
          styles.tabBar,
          isWeb && { height: 60, paddingBottom: 8, paddingTop: 8 } // أصغر على الويب
        ],
        tabBarIcon: ({ focused }) => {
          let iconName;
          let label;

          if (route.name === 'HomeTab') {
            iconName = focused ? 'home' : 'home-outline';
            label = 'Home';
          } else if (route.name === 'Courses') {
            iconName = focused ? 'book' : 'book-outline';
            label = 'Courses';
          } else if (route.name === 'Search') {
            return (
              <View style={styles.searchButtonWrapper}>
                <View style={styles.searchIconContainer}>
                  <Ionicons name="search" size={26} color="#FFFFFF" />
                </View>
              </View>
            );
          } else if (route.name === 'Favorites') {
            iconName = focused ? 'heart' : 'heart-outline';
            label = 'Favorites';
          } else if (route.name === 'Profile') {
            iconName = focused ? 'person' : 'person-outline';
            label = 'Profile';
          }

          return (
            <View style={styles.tabItem}>
              <View style={[styles.iconContainer, focused && styles.iconContainerActive]}>
                <Ionicons name={iconName} size={24} color={focused ? '#FFFFFF' : '#64748B'} />
              </View>
              <Text style={[styles.label, focused && styles.labelActive]}>{label}</Text>
            </View>
          );
        },
      })}
    >
      <Tab.Screen name="HomeTab" component={HomeScreen} />
      <Tab.Screen name="Courses" component={CourseListScreen} />
      <Tab.Screen
        name="Search"
        component={CourseListScreen}
        listeners={({ navigation }) => ({
          tabPress: (e) => {
            e.preventDefault();
            navigation.navigate('Courses');
          },
        })}
      />
      <Tab.Screen name="Favorites" component={FavoritesScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: '#1E293B',
    height: Platform.OS === 'ios' ? 88 : 70,
    paddingBottom: Platform.OS === 'ios' ? 20 : 12,
    paddingTop: 12,
    borderTopWidth: 0,
    elevation: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -5 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    position: 'absolute',
  },
  tabItem: { alignItems: 'center', justifyContent: 'center', flex: 1 },
  iconContainer: { width: 50, height: 50, borderRadius: 25, justifyContent: 'center', alignItems: 'center', marginBottom: 4 },
  iconContainerActive: { backgroundColor: '#3B82F6', shadowColor: '#3B82F6', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.5, shadowRadius: 8, elevation: 10 },
  label: { fontSize: 10, fontWeight: '600', color: '#64748B', letterSpacing: 0.3 },
  labelActive: { color: '#3B82F6', fontWeight: '700' },
  searchButtonWrapper: { alignItems: 'center', justifyContent: 'center', marginTop: -25 },
  searchIconContainer: { width: 60, height: 60, borderRadius: 30, backgroundColor: '#3B82F6', justifyContent: 'center', alignItems: 'center', shadowColor: '#3B82F6', shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.6, shadowRadius: 12, elevation: 15, borderWidth: 5, borderColor: '#1E293B' },
});

export default BottomTabNavigator;
