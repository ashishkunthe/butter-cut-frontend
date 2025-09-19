import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Image,
  ActivityIndicator,
} from "react-native";
import * as DocumentPicker from "expo-document-picker";
import Video from "expo-video";
import ApiService from "../services/ApiService";

const HomeScreen = ({ navigation }) => {
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const selectVideo = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: "video/*",
        copyToCacheDirectory: true,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        const video = result.assets[0];
        console.log("Selected video:", video);
        setSelectedVideo(video);
      }
    } catch (error) {
      console.error("Video selection error:", error);
      Alert.alert("Error", "Failed to select video");
    }
  };

  const proceedToEditor = () => {
    if (!selectedVideo) {
      Alert.alert("Error", "Please select a video first");
      return;
    }

    navigation.navigate("Editor", { videoUri: selectedVideo.uri });
  };

  const testBackendConnection = async () => {
    setIsLoading(true);
    try {
      await ApiService.healthCheck();
      Alert.alert("Success", "Backend connection successful!");
    } catch (error) {
      Alert.alert("Error", `Backend connection failed: ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Video Editor</Text>
      <Text style={styles.subtitle}>Select a video to start editing</Text>

      {selectedVideo && (
        <View style={styles.videoPreview}>
          <Video
            source={{ uri: selectedVideo.uri }}
            style={styles.video}
            useNativeControls
            resizeMode="contain"
            shouldPlay={false}
          />
          <Text style={styles.videoInfo}>Selected: {selectedVideo.name}</Text>
        </View>
      )}

      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.primaryButton} onPress={selectVideo}>
          <Text style={styles.buttonText}>
            {selectedVideo ? "Change Video" : "Select Video"}
          </Text>
        </TouchableOpacity>

        {selectedVideo && (
          <TouchableOpacity
            style={styles.primaryButton}
            onPress={proceedToEditor}
          >
            <Text style={styles.buttonText}>Edit Video</Text>
          </TouchableOpacity>
        )}

        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={testBackendConnection}
          disabled={isLoading}
        >
          {isLoading ? (
            <ActivityIndicator color="#2196F3" />
          ) : (
            <Text style={styles.secondaryButtonText}>Test Backend</Text>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f5f5f5",
    justifyContent: "center",
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 10,
    color: "#333",
  },
  subtitle: {
    fontSize: 16,
    textAlign: "center",
    marginBottom: 30,
    color: "#666",
  },
  videoPreview: {
    alignItems: "center",
    marginBottom: 30,
  },
  video: {
    width: 300,
    height: 200,
    borderRadius: 10,
    backgroundColor: "#000",
  },
  videoInfo: {
    marginTop: 10,
    fontSize: 14,
    color: "#666",
    textAlign: "center",
  },
  buttonContainer: {
    gap: 15,
  },
  primaryButton: {
    backgroundColor: "#2196F3",
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  secondaryButton: {
    backgroundColor: "transparent",
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: "#2196F3",
    alignItems: "center",
  },
  secondaryButtonText: {
    color: "#2196F3",
    fontSize: 16,
    fontWeight: "bold",
  },
});

export default HomeScreen;
