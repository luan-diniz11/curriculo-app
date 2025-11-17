import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';

interface EducationItem {
  id: string;
  institution: string;
  course: string;
  year: string;
}

interface EducationProps {
  data: {
    education: EducationItem[];
  };
}

export default function Education({ data }: EducationProps) {
  const renderItem = ({ item }: { item: EducationItem }) => (
    <View style={styles.item}>
      <Text style={styles.course}>{item.course}</Text>
      <Text style={styles.institution}>{item.institution}</Text>
      <Text style={styles.year}>{item.year}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Formação Acadêmica</Text>
      <FlatList
        data={data.education}
        renderItem={renderItem}
        keyExtractor={(item: EducationItem) => item.id}
        scrollEnabled={false}
      />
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
  item: {
    backgroundColor: '#ffffff',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#34C759',
  },
  course: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 2,
  },
  institution: {
    fontSize: 14,
    color: '#34C759',
    fontWeight: '500',
    marginBottom: 2,
  },
  year: {
    fontSize: 12,
    color: '#888',
  },
});
