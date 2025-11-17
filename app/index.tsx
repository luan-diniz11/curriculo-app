import React from 'react';
import { ScrollView, View, StyleSheet } from 'react-native';
import ProfileHeader from '../components/ProfileHeader';
import About from '../components/About';
import Experience from '../components/Experience';
import Education from '../components/Education';
import Skills from '../components/Skills';
import Contact from '../components/Contact';
import { CurriculumData } from '../data/curriculumData';

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <ProfileHeader data={CurriculumData} />
      <View style={styles.divider} />
      <About data={CurriculumData} />
      <View style={styles.divider} />
      <Experience data={CurriculumData} />
      <View style={styles.divider} />
      <Education data={CurriculumData} />
      <View style={styles.divider} />
      <Skills data={CurriculumData} />
      <View style={styles.divider} />
      <Contact data={CurriculumData} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  divider: {
    height: 1,
    backgroundColor: '#e0e0e0',
    marginVertical: 16,
  },
});
