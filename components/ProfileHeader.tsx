import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, Modal } from 'react-native';

interface ProfileHeaderProps {
  data: {
    profile: {
      name: string;
      title: string;
      photo: string;
    };
  };
}

export default function ProfileHeader({ data }: ProfileHeaderProps) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const { name, title, photo } = data.profile;

  return (
    <View style={styles.container}>
      <TouchableOpacity
        onPress={() => setSelectedImage(photo)}
        activeOpacity={0.8}
      >
        <Image
          source={{ uri: photo }}
          style={styles.photo}
        />
      </TouchableOpacity>

      <Text style={styles.name}>{name}</Text>
      <Text style={styles.title}>{title}</Text>

      <Modal visible={!!selectedImage} transparent={true}>
        <TouchableOpacity
          style={styles.imageModal}
          onPress={() => setSelectedImage(null)}
        >
          <Image
            source={{ uri: selectedImage || '' }}
            style={styles.fullImage}
            resizeMode="contain"
          />
        </TouchableOpacity>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingTop: 24,
    paddingHorizontal: 16,
  },
  photo: {
    width: 140,
    height: 140,
    borderRadius: 70,
    borderWidth: 3,
    borderColor: '#007AFF',
    marginBottom: 16,
  },
  name: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 4,
    textAlign: 'center',
  },
  title: {
    fontSize: 16,
    color: '#666',
    marginBottom: 8,
    textAlign: 'center',
  },
  imageModal: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  fullImage: {
    width: '100%',
    height: '100%',
  },
});
