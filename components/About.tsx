import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface AboutProps {
  data: {
    about: {
      summary: string;
    };
  };
}

export default function About({ data }: AboutProps) {
  const { summary } = data.about;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sobre</Text>
      <Text style={styles.summary}>{summary}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 12,
  },
  summary: {
    fontSize: 14,
    color: '#444',
    lineHeight: 22,
  },
});
