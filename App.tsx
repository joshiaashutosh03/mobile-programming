import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

export default function App() {
  const [screen, setScreen] = useState('Home');

  const renderScreen = () => {
    switch (screen) {
      case 'Workout':
        return <WorkoutScreen />;
      case 'Diet':
        return <DietScreen />;
      case 'Progress':
        return <ProgressScreen />;
      case 'Profile':
        return <ProfileScreen />;
      default:
        return <HomeScreen />;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {renderScreen()}

      <View style={styles.bottomNav}>
  <TouchableOpacity style={styles.navItem}>
    <Text style={styles.navIcon}>🏠</Text>
    <Text style={styles.navText}>Home</Text>
  </TouchableOpacity>

  <TouchableOpacity style={styles.navItem}>
    <Text style={styles.navIcon}>🏋️</Text>
    <Text style={styles.navText}>Workout</Text>
  </TouchableOpacity>

  <TouchableOpacity style={styles.navItem}>
    <Text style={styles.navIcon}>🥗</Text>
    <Text style={styles.navText}>Diet</Text>
  </TouchableOpacity>

  <TouchableOpacity style={styles.navItem}>
    <Text style={styles.navIcon}>📈</Text>
    <Text style={styles.navText}>Progress</Text>
  </TouchableOpacity>

  <TouchableOpacity style={styles.navItem}>
    <Text style={styles.navIcon}>👤</Text>
    <Text style={styles.navText}>Profile</Text>
  </TouchableOpacity>
</View>
    </SafeAreaView>
  );
}

type NavItemProps = {
  icon: string;
  label: string;
  screen: string;
  current: string;
  setScreen: React.Dispatch<React.SetStateAction<string>>;
};

const NavItem = ({ icon, label, screen, current, setScreen }: NavItemProps) => (
  <TouchableOpacity onPress={() => setScreen(screen)} style={styles.navItem}>
    <Ionicons
      name={icon}
      size={24}
      color={current === screen ? '#22C55E' : '#94A3B8'}
    />
    <Text
      style={[
        styles.navText,
        current === screen && { color: '#22C55E' },
      ]}>
      {label}
    </Text>
  </TouchableOpacity>
);

function HomeScreen() {
  return (
    <ScrollView style={styles.screen}>
      <Text style={styles.greeting}>💪 Welcome Back!</Text>
      <Text style={styles.subtitle}>Stay Strong. Stay Consistent.</Text>

      <View style={styles.row}>
        <Card title="Calories" value="2450 / 3000" icon="flame" />
        <Card title="Water" value="2.8L / 4L" icon="water" />
      </View>

      <View style={styles.row}>
        <Card title="Weight" value="78 KG" icon="fitness" />
        <Card title="BMI" value="23.1" icon="body" />
      </View>

      <View style={styles.largeCard}>
        <Text style={styles.cardTitle}>Today's Workout</Text>
        <Text style={styles.workoutItem}>Bench Press - 4 x 8</Text>
        <Text style={styles.workoutItem}>Incline Press - 3 x 10</Text>
        <Text style={styles.workoutItem}>Shoulder Press - 3 x 12</Text>
        <Text style={styles.workoutItem}>Tricep Pushdown - 4 x 12</Text>

        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Start Workout</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.largeCard}>
        <Text style={styles.cardTitle}>Weekly Progress</Text>

        <Text style={styles.progress}>Mon ███████</Text>
        <Text style={styles.progress}>Tue █████</Text>
        <Text style={styles.progress}>Wed ████████</Text>
        <Text style={styles.progress}>Thu ██████</Text>
        <Text style={styles.progress}>Fri ███████</Text>
      </View>

      <View style={styles.largeCard}>
        <Text style={styles.cardTitle}>Motivation</Text>
        <Text style={styles.quote}>
          "Success starts with self-discipline."
        </Text>
      </View>
    </ScrollView>
  );
}

function WorkoutScreen() {
  return (
    <ScrollView style={styles.screen}>
      <Text style={styles.pageTitle}>Workout Plans</Text>

      <WorkoutCard
        title="Push Day"
        exercises={[
          'Bench Press 4x8',
          'Incline Press 3x10',
          'Shoulder Press 3x12',
          'Tricep Pushdown 4x12',
        ]}
      />

      <WorkoutCard
        title="Pull Day"
        exercises={[
          'Deadlift 4x6',
          'Pull Ups 4x10',
          'Barbell Row 4x8',
          'Bicep Curl 3x12',
        ]}
      />

      <WorkoutCard
        title="Leg Day"
        exercises={[
          'Squat 4x8',
          'Leg Press 4x12',
          'Hamstring Curl 3x12',
          'Calf Raise 4x15',
        ]}
      />
    </ScrollView>
  );
}

function DietScreen() {
  return (
    <ScrollView style={styles.screen}>
      <Text style={styles.pageTitle}>Diet Plans</Text>

      <View style={styles.largeCard}>
        <Text style={styles.cardTitle}>Bulking Diet</Text>
        <Text style={styles.text}>Calories: 3200</Text>
        <Text style={styles.text}>Protein: 180g</Text>
        <Text style={styles.text}>Carbs: 420g</Text>
        <Text style={styles.text}>Fat: 80g</Text>

        <Text style={styles.meal}>🥣 Breakfast: Oats, Eggs, Banana</Text>
        <Text style={styles.meal}>🍗 Lunch: Chicken, Rice, Salad</Text>
        <Text style={styles.meal}>🥩 Dinner: Steak, Potato</Text>
      </View>

      <View style={styles.largeCard}>
        <Text style={styles.cardTitle}>Cutting Diet</Text>
        <Text style={styles.text}>Calories: 2200</Text>
        <Text style={styles.text}>Protein: 190g</Text>
        <Text style={styles.text}>Carbs: 180g</Text>
        <Text style={styles.text}>Fat: 60g</Text>

        <Text style={styles.meal}>🥚 Breakfast: Eggs & Oats</Text>
        <Text style={styles.meal}>🐟 Lunch: Fish & Vegetables</Text>
        <Text style={styles.meal}>🥗 Dinner: Chicken Salad</Text>
      </View>
    </ScrollView>
  );
}

function ProgressScreen() {
  return (
    <ScrollView style={styles.screen}>
      <Text style={styles.pageTitle}>Progress</Text>

      <View style={styles.largeCard}>
        <Text style={styles.cardTitle}>Current Weight</Text>
        <Text style={styles.bigNumber}>78 KG</Text>
      </View>

      <View style={styles.largeCard}>
        <Text style={styles.cardTitle}>Goal Weight</Text>
        <Text style={styles.bigNumber}>85 KG</Text>
      </View>

      <View style={styles.largeCard}>
        <Text style={styles.cardTitle}>Workout Streak</Text>
        <Text style={styles.bigNumber}>18 Days 🔥</Text>
      </View>

      <View style={styles.largeCard}>
        <Text style={styles.cardTitle}>Calories Burned</Text>
        <Text style={styles.bigNumber}>12,540</Text>
      </View>
    </ScrollView>
  );
}

function ProfileScreen() {
  return (
    <ScrollView style={styles.screen}>
      <Text style={styles.pageTitle}>Profile</Text>

      <View style={styles.profile}>
        <Ionicons name="person-circle" size={120} color="#22C55E" />

        <Text style={styles.profileName}>Aashutosh</Text>

        <Text style={styles.profileText}>Age: 21</Text>
        <Text style={styles.profileText}>Height: 178 cm</Text>
        <Text style={styles.profileText}>Weight: 78 KG</Text>
        <Text style={styles.profileText}>Goal: Lean Bulk</Text>
        <Text style={styles.profileText}>Membership: Premium</Text>
      </View>
    </ScrollView>
  );
}

type CardProps = {
  title: string;
  value: string;
  icon: string;
};

function Card({ title, value, icon }: CardProps) {
  return (
    <View style={styles.card}>
      <Ionicons name={icon} size={28} color="#22C55E" />
      <Text style={styles.cardTitle}>{title}</Text>
      <Text style={styles.cardValue}>{value}</Text>
    </View>
  );
}

type WorkoutCardProps = {
  title: string;
  exercises: string[];
}; 

function WorkoutCard({ title, exercises }: WorkoutCardProps) {
  return (
    <View style={styles.largeCard}>
      <Text style={styles.cardTitle}>{title}</Text>

      {exercises.map((item: string, index: number) => (
        <Text key={index} style={styles.workoutItem}>
          • {item}
        </Text>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
  screen: {
    flex: 1,
    padding: 15,
  },
  greeting: {
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold',
    marginTop: 10,
  },
  subtitle: {
    color: '#94A3B8',
    marginBottom: 20,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  card: {
    backgroundColor: '#1E293B',
    width: '48%',
    padding: 15,
    borderRadius: 15,
    marginBottom: 15,
  },
  cardTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginTop: 10,
  },
  cardValue: {
    color: '#22C55E',
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 5,
  },
  largeCard: {
    backgroundColor: '#1E293B',
    padding: 18,
    borderRadius: 15,
    marginBottom: 15,
  },
  workoutItem: {
    color: '#E2E8F0',
    marginTop: 8,
  },
  button: {
    backgroundColor: '#22C55E',
    marginTop: 15,
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  progress: {
    color: '#fff',
    marginTop: 8,
  },
  quote: {
    color: '#22C55E',
    fontStyle: 'italic',
    marginTop: 10,
  },
  pageTitle: {
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  text: {
    color: '#fff',
    marginTop: 5,
  },
  meal: {
    color: '#E2E8F0',
    marginTop: 10,
  },
  bigNumber: {
    color: '#22C55E',
    fontSize: 28,
    fontWeight: 'bold',
    marginTop: 10,
  },
  profile: {
    alignItems: 'center',
    marginTop: 20,
  },
  profileName: {
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold',
    marginTop: 10,
  },
  profileText: {
    color: '#E2E8F0',
    fontSize: 16,
    marginTop: 10,
  },
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: '#1E293B',
    justifyContent: 'space-around',
    paddingVertical: 12,
  },
  navItem: {
    alignItems: 'center',
  },
  navIcon: {
  fontSize: 24,
  marginBottom: 2,
},
  navText: {
    color: '#94A3B8',
    fontSize: 12,
    marginTop: 2,
  },
});