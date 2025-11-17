import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  LayoutAnimation,
} from 'react-native';

interface ExperienceItem {
  id: string;
  company: string;
  position: string;
  period: string;
  description: string;
}

interface ExperienceProps {
  data: {
    experience: ExperienceItem[];
  };
}

export default function Experience({ data }: ExperienceProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpandedId(expandedId === id ? null : id);
  };

  const renderItem = ({ item }: { item: ExperienceItem }) => (
    <TouchableOpacity
      style={styles.item}
      onPress={() => toggleExpand(item.id)}
      activeOpacity={0.7}
    >
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <Text style={styles.position}>{item.position}</Text>
          <Text style={styles.company}>{item.company}</Text>
          <Text style={styles.period}>{item.period}</Text>
        </View>
        <Text style={styles.arrow}>{expandedId === item.id ? '▲' : '▼'}</Text>
      </View>

      {expandedId === item.id && (
        <Text style={styles.description}>{item.description}</Text>
      )}
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Experiência Profissional</Text>
      <FlatList
        data={data.experience}
        renderItem={renderItem}
        keyExtractor={(item: ExperienceItem) => item.id}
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
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#007AFF',
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  headerContent: {
    flex: 1,
  },
  position: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 2,
  },
  company: {
    fontSize: 14,
    color: '#007AFF',
    fontWeight: '500',
    marginBottom: 2,
  },
  period: {
    fontSize: 12,
    color: '#888',
  },
  arrow: {
    fontSize: 12,
    color: '#888',
  },
  description: {
    fontSize: 13,
    color: '#555',
    lineHeight: 20,
    paddingHorizontal: 12,
    paddingBottom: 12,
  },
});
