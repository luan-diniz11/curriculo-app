import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList, Linking } from 'react-native';

interface ContactItem {
  id: string;
  type: 'email' | 'phone' | 'whatsapp' | 'linkedin' | 'github' | 'website';
  label: string;
  value: string;
  icon: string;
}

interface ContactProps {
  data: {
    contact: ContactItem[];
  };
}

export default function Contact({ data }: ContactProps) {
  const handlePress = (item: ContactItem) => {
    let url = '';
    switch (item.type) {
      case 'email':
        url = `mailto:${item.value}`;
        break;
      case 'phone':
        url = `tel:${item.value}`;
        break;
      case 'whatsapp':
        url = `https://wa.me/${item.value.replace(/\D/g, '')}`;
        break;
      case 'linkedin':
        url = item.value.startsWith('http') ? item.value : `https://linkedin.com/in/${item.value}`;
        break;
      case 'github':
        url = item.value.startsWith('http') ? item.value : `https://github.com/${item.value}`;
        break;
      case 'website':
        url = item.value.startsWith('http') ? item.value : `https://${item.value}`;
        break;
    }
    if (url) {
      Linking.openURL(url).catch((err) => console.error('Erro ao abrir link:', err));
    }
  };

  const renderItem = ({ item }: { item: ContactItem }) => (
    <TouchableOpacity
      style={styles.contactCard}
      onPress={() => handlePress(item)}
      activeOpacity={0.7}
    >
      <Text style={styles.icon}>{item.icon}</Text>
      <View style={styles.contactInfo}>
        <Text style={styles.label}>{item.label}</Text>
        <Text style={styles.value} numberOfLines={1}>
          {item.value}
        </Text>
      </View>
      <Text style={styles.arrow}>→</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Contato</Text>
      <FlatList
        data={data.contact}
        renderItem={renderItem}
        keyExtractor={(item: ContactItem) => item.id}
        scrollEnabled={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    paddingBottom: 24,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 12,
  },
  contactCard: {
    backgroundColor: '#ffffff',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    borderLeftWidth: 4,
    borderLeftColor: '#FF3B30',
  },
  icon: {
    fontSize: 20,
    marginRight: 12,
  },
  contactInfo: {
    flex: 1,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1a1a1a',
    marginBottom: 2,
  },
  value: {
    fontSize: 13,
    color: '#0a84ff',
  },
  arrow: {
    fontSize: 16,
    color: '#ccc',
    marginLeft: 8,
  },
});
