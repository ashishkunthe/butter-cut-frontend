import React, { useState, useRef } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  Modal,
  ActivityIndicator,
} from "react-native";
import Video from "expo-video";
import VideoPlayer from "../components/VideoPlayer";
import OverlayEditor from "../components/OverlayEditor";
import { DEFAULT_OVERLAY } from "../utils/constants";
import ApiService from "../services/ApiService";

const EditorScreen = ({ route, navigation }) => {
  const { videoUri } = route.params;
  const [overlays, setOverlays] = useState([]);
  const [selectedOverlay, setSelectedOverlay] = useState(null);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const videoRef = useRef(null);

  const addTextOverlay = () => {
    const newOverlay = {
      ...DEFAULT_OVERLAY.text,
      id: Date.now().toString(),
      start_time: currentTime,
      end_time: currentTime + 4,
    };
    setOverlays([...overlays, newOverlay]);
  };

  const addImageOverlay = () => {
    const newOverlay = {
      ...DEFAULT_OVERLAY.image,
      id: Date.now().toString(),
      start_time: currentTime,
      end_time: currentTime + 4,
    };
    setOverlays([...overlays, newOverlay]);
  };

  const addVideoOverlay = () => {
    const newOverlay = {
      ...DEFAULT_OVERLAY.video,
      id: Date.now().toString(),
      start_time: currentTime,
      end_time: currentTime + 5,
    };
    setOverlays([...overlays, newOverlay]);
  };

  const updateOverlay = (updatedOverlay) => {
    setOverlays(
      overlays.map((overlay) =>
        overlay.id === updatedOverlay.id ? updatedOverlay : overlay
      )
    );
    setSelectedOverlay(updatedOverlay);
  };

  const deleteOverlay = (overlayId) => {
    setOverlays(overlays.filter((overlay) => overlay.id !== overlayId));
    if (selectedOverlay?.id === overlayId) {
      setSelectedOverlay(null);
    }
  };

  const processVideo = async () => {
    if (overlays.length === 0) {
      Alert.alert("Info", "Add at least one overlay before processing");
      return;
    }

    setIsProcessing(true);

    try {
      // Prepare overlays data (remove id field for backend)
      const processedOverlays = overlays.map((overlay) => {
        const { id, ...overlayData } = overlay;
        return overlayData;
      });

      console.log("Processing video with overlays:", processedOverlays);

      const response = await ApiService.uploadVideo(
        videoUri,
        processedOverlays
      );

      console.log("Upload response:", response);

      // Navigate to result screen with job ID
      navigation.navigate("Result", {
        jobId: response.job_id,
        overlaysCount: overlays.length,
      });
    } catch (error) {
      console.error("Processing error:", error);
      Alert.alert("Error", `Failed to process video: ${error.message}`);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.videoContainer}>
        <VideoPlayer
          videoUri={videoUri}
          ref={videoRef}
          overlays={overlays}
          currentTime={currentTime}
          onTimeUpdate={setCurrentTime}
        />
      </View>

      <View style={styles.controlsContainer}>
        <Text style={styles.timeIndicator}>
          Current Time: {currentTime.toFixed(1)}s
        </Text>

        <View style={styles.overlayButtons}>
          <TouchableOpacity
            style={styles.overlayButton}
            onPress={addTextOverlay}
          >
            <Text style={styles.overlayButtonText}>Add Text</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.overlayButton}
            onPress={addImageOverlay}
          >
            <Text style={styles.overlayButtonText}>Add Image</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.overlayButton}
            onPress={addVideoOverlay}
          >
            <Text style={styles.overlayButtonText}>Add Video</Text>
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.overlaysList}>
          <Text style={styles.overlaysTitle}>Overlays ({overlays.length})</Text>
          {overlays.map((overlay, index) => (
            <TouchableOpacity
              key={overlay.id}
              style={[
                styles.overlayItem,
                selectedOverlay?.id === overlay.id &&
                  styles.selectedOverlayItem,
              ]}
              onPress={() => {
                setSelectedOverlay(overlay);
                setIsModalVisible(true);
              }}
            >
              <View style={styles.overlayItemContent}>
                <Text style={styles.overlayItemTitle}>
                  {overlay.type.toUpperCase()} {index + 1}
                </Text>
                <Text style={styles.overlayItemDetails}>
                  {overlay.start_time}s - {overlay.end_time}s
                </Text>
                <Text style={styles.overlayItemContent}>
                  {overlay.content || "No content"}
                </Text>
              </View>
              <TouchableOpacity
                style={styles.deleteButton}
                onPress={() => deleteOverlay(overlay.id)}
              >
                <Text style={styles.deleteButtonText}>✕</Text>
              </TouchableOpacity>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <TouchableOpacity
          style={[styles.processButton, isProcessing && styles.disabledButton]}
          onPress={processVideo}
          disabled={isProcessing}
        >
          {isProcessing ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.processButtonText}>Process Video</Text>
          )}
        </TouchableOpacity>
      </View>

      <Modal
        visible={isModalVisible}
        animationType="slide"
        presentationStyle="pageSheet"
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <TouchableOpacity onPress={() => setIsModalVisible(false)}>
              <Text style={styles.modalCloseText}>Cancel</Text>
            </TouchableOpacity>
            <Text style={styles.modalTitle}>Edit Overlay</Text>
            <TouchableOpacity onPress={() => setIsModalVisible(false)}>
              <Text style={styles.modalSaveText}>Done</Text>
            </TouchableOpacity>
          </View>

          {selectedOverlay && (
            <OverlayEditor
              overlay={selectedOverlay}
              onUpdate={updateOverlay}
              videoDuration={30} // You might want to get actual duration
            />
          )}
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  videoContainer: {
    height: 250,
    backgroundColor: "#000",
  },
  controlsContainer: {
    flex: 1,
    padding: 20,
  },
  timeIndicator: {
    fontSize: 16,
    textAlign: "center",
    marginBottom: 15,
    color: "#666",
  },
  overlayButtons: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 20,
  },
  overlayButton: {
    backgroundColor: "#4CAF50",
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 8,
    flex: 1,
    marginHorizontal: 5,
  },
  overlayButtonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
  },
  overlaysList: {
    flex: 1,
    marginBottom: 20,
  },
  overlaysTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#333",
  },
  overlayItem: {
    backgroundColor: "#fff",
    padding: 15,
    marginBottom: 10,
    borderRadius: 8,
    flexDirection: "row",
    alignItems: "center",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  selectedOverlayItem: {
    borderColor: "#2196F3",
    borderWidth: 2,
  },
  overlayItemContent: {
    flex: 1,
  },
  overlayItemTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
  },
  overlayItemDetails: {
    fontSize: 14,
    color: "#666",
    marginTop: 2,
  },
  deleteButton: {
    backgroundColor: "#f44336",
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
  },
  deleteButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  processButton: {
    backgroundColor: "#2196F3",
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: "center",
  },
  disabledButton: {
    backgroundColor: "#ccc",
  },
  processButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  modalContainer: {
    flex: 1,
    backgroundColor: "#fff",
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "bold",
  },
  modalCloseText: {
    color: "#f44336",
    fontSize: 16,
  },
  modalSaveText: {
    color: "#2196F3",
    fontSize: 16,
    fontWeight: "bold",
  },
});

export default EditorScreen;
