import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Slider,
  Alert,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import * as DocumentPicker from "expo-document-picker";

const OverlayEditor = ({ overlay, onUpdate, videoDuration = 30 }) => {
  const [localOverlay, setLocalOverlay] = useState({ ...overlay });

  const updateField = (field, value) => {
    const updated = { ...localOverlay, [field]: value };
    setLocalOverlay(updated);
    onUpdate(updated);
  };

  const pickImage = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 1,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        updateField("content", result.assets[0].uri);
      }
    } catch (error) {
      console.error("Image picker error:", error);
      Alert.alert("Error", "Failed to pick image");
    }
  };

  const pickVideo = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: "video/*",
        copyToCacheDirectory: true,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        updateField("content", result.assets[0].uri);
      }
    } catch (error) {
      console.error("Video picker error:", error);
      Alert.alert("Error", "Failed to pick video");
    }
  };

  const renderTextControls = () => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Text Settings</Text>

      <Text style={styles.label}>Text Content:</Text>
      <TextInput
        style={styles.textInput}
        value={localOverlay.content}
        onChangeText={(text) => updateField("content", text)}
        placeholder="Enter text content"
        multiline
      />

      <Text style={styles.label}>Font Size: {localOverlay.font_size}</Text>
      <Slider
        style={styles.slider}
        minimumValue={12}
        maximumValue={72}
        value={localOverlay.font_size}
        onValueChange={(value) => updateField("font_size", Math.round(value))}
        step={1}
      />

      <Text style={styles.label}>Color:</Text>
      <View style={styles.colorButtons}>
        {["white", "black", "red", "blue", "green", "yellow"].map((color) => (
          <TouchableOpacity
            key={color}
            style={[
              styles.colorButton,
              { backgroundColor: color },
              localOverlay.color === color && styles.selectedColor,
            ]}
            onPress={() => updateField("color", color)}
          />
        ))}
      </View>
    </View>
  );

  const renderImageControls = () => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Image Settings</Text>

      <TouchableOpacity style={styles.pickerButton} onPress={pickImage}>
        <Text style={styles.pickerButtonText}>Select Image</Text>
      </TouchableOpacity>

      {localOverlay.content && (
        <Text style={styles.selectedFile}>
          Selected: {localOverlay.content.split("/").pop()}
        </Text>
      )}

      <Text style={styles.label}>
        Width: {(localOverlay.width * 100).toFixed(0)}%
      </Text>
      <Slider
        style={styles.slider}
        minimumValue={0.1}
        maximumValue={1.0}
        value={localOverlay.width}
        onValueChange={(value) => updateField("width", value)}
        step={0.01}
      />

      <Text style={styles.label}>
        Height: {(localOverlay.height * 100).toFixed(0)}%
      </Text>
      <Slider
        style={styles.slider}
        minimumValue={0.1}
        maximumValue={1.0}
        value={localOverlay.height}
        onValueChange={(value) => updateField("height", value)}
        step={0.01}
      />
    </View>
  );

  const renderVideoControls = () => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Video Settings</Text>

      <TouchableOpacity style={styles.pickerButton} onPress={pickVideo}>
        <Text style={styles.pickerButtonText}>Select Video Clip</Text>
      </TouchableOpacity>

      {localOverlay.content && (
        <Text style={styles.selectedFile}>
          Selected: {localOverlay.content.split("/").pop()}
        </Text>
      )}

      <Text style={styles.label}>
        Width: {(localOverlay.width * 100).toFixed(0)}%
      </Text>
      <Slider
        style={styles.slider}
        minimumValue={0.1}
        maximumValue={1.0}
        value={localOverlay.width}
        onValueChange={(value) => updateField("width", value)}
        step={0.01}
      />

      <Text style={styles.label}>
        Height: {(localOverlay.height * 100).toFixed(0)}%
      </Text>
      <Slider
        style={styles.slider}
        minimumValue={0.1}
        maximumValue={1.0}
        value={localOverlay.height}
        onValueChange={(value) => updateField("height", value)}
        step={0.01}
      />
    </View>
  );

  return (
    <ScrollView style={styles.container}>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Position</Text>

        <Text style={styles.label}>
          X Position: {(localOverlay.x * 100).toFixed(0)}%
        </Text>
        <Slider
          style={styles.slider}
          minimumValue={0}
          maximumValue={1}
          value={localOverlay.x}
          onValueChange={(value) => updateField("x", value)}
          step={0.01}
        />

        <Text style={styles.label}>
          Y Position: {(localOverlay.y * 100).toFixed(0)}%
        </Text>
        <Slider
          style={styles.slider}
          minimumValue={0}
          maximumValue={1}
          value={localOverlay.y}
          onValueChange={(value) => updateField("y", value)}
          step={0.01}
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Timing</Text>

        <Text style={styles.label}>
          Start Time: {localOverlay.start_time.toFixed(1)}s
        </Text>
        <Slider
          style={styles.slider}
          minimumValue={0}
          maximumValue={videoDuration}
          value={localOverlay.start_time}
          onValueChange={(value) => updateField("start_time", value)}
          step={0.1}
        />

        <Text style={styles.label}>
          End Time: {localOverlay.end_time.toFixed(1)}s
        </Text>
        <Slider
          style={styles.slider}
          minimumValue={localOverlay.start_time}
          maximumValue={videoDuration}
          value={localOverlay.end_time}
          onValueChange={(value) => updateField("end_time", value)}
          step={0.1}
        />

        <Text style={styles.duration}>
          Duration:{" "}
          {(localOverlay.end_time - localOverlay.start_time).toFixed(1)}s
        </Text>
      </View>

      {localOverlay.type === "text" && renderTextControls()}
      {localOverlay.type === "image" && renderImageControls()}
      {localOverlay.type === "video" && renderVideoControls()}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  section: {
    marginBottom: 25,
    padding: 15,
    backgroundColor: "#f9f9f9",
    borderRadius: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 15,
    color: "#333",
  },
  label: {
    fontSize: 16,
    marginBottom: 5,
    color: "#666",
  },
  slider: {
    width: "100%",
    height: 40,
    marginBottom: 15,
  },
  textInput: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 10,
    fontSize: 16,
    backgroundColor: "#fff",
    marginBottom: 15,
    minHeight: 40,
  },
  colorButtons: {
    flexDirection: "row",
    gap: 10,
    marginTop: 5,
  },
  colorButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: "#ddd",
  },
  selectedColor: {
    borderColor: "#2196F3",
    borderWidth: 3,
  },
  pickerButton: {
    backgroundColor: "#2196F3",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 10,
  },
  pickerButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  selectedFile: {
    fontSize: 14,
    color: "#666",
    marginBottom: 15,
    fontStyle: "italic",
  },
  duration: {
    fontSize: 16,
    color: "#2196F3",
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 10,
  },
});

export default OverlayEditor;
