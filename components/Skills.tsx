import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';

interface Skill {
  id: string;
  name: string;
  level: number; // 1-5
  type: 'hard' | 'soft';
}

interface SkillsProps {
  data: {
    skills: Skill[];
  };
}

export default function Skills({ data }: SkillsProps) {
  const hardSkills = data.skills.filter((s) => s.type === 'hard');
  const softSkills = data.skills.filter((s) => s.type === 'soft');

  const getLevelColor = (level: number) => {
    if (level <= 1) return '#FF3B30';
    if (level <= 2) return '#FF9500';
    if (level <= 3) return '#FFCC00';
    if (level <= 4) return '#34C759';
    return '#007AFF';
  };

  const renderSkill = ({ item }: { item: Skill }) => (
    <View style={styles.skillCard}>
      <View style={styles.skillInfo}>
        <Text style={styles.skillName}>{item.name}</Text>
        <View style={styles.proficiencyBar}>
          {Array.from({ length: 5 }).map((_, i) => (
            <View
              key={i}
              style={[
                styles.proficiencySegment,
                i < item.level && {
                  backgroundColor: getLevelColor(item.level),
                },
              ]}
            />
          ))}
        </View>
      </View>
      <Text style={[styles.level, { color: getLevelColor(item.level) }]}>
        {item.level}/5
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Habilidades</Text>

      <Text style={styles.subtitle}>Hard Skills</Text>
      <FlatList
        data={hardSkills}
        renderItem={renderSkill}
        keyExtractor={(item: Skill) => item.id}
        scrollEnabled={false}
      />

      <Text style={styles.subtitle}>Soft Skills</Text>
      <FlatList
        data={softSkills}
        renderItem={renderSkill}
        keyExtractor={(item: Skill) => item.id}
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
  subtitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
    marginTop: 12,
    marginBottom: 8,
  },
  skillCard: {
    backgroundColor: '#ffffff',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderLeftWidth: 4,
    borderLeftColor: '#FF9500',
  },
  skillInfo: {
    flex: 1,
  },
  skillName: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1a1a1a',
    marginBottom: 6,
  },
  proficiencyBar: {
    flexDirection: 'row',
    gap: 4,
  },
  proficiencySegment: {
    flex: 1,
    height: 6,
    backgroundColor: '#e0e0e0',
    borderRadius: 3,
  },
  level: {
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 12,
  },
});
