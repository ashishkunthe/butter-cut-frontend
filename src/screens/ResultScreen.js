import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Alert,
  ProgressBarAndroid,
  ProgressViewIOS,
  Platform,
  Share,
  Linking,
} from "react-native";
import * as FileSystem from "expo-file-system";
import ApiService from "../services/ApiService";
import { JOB_STATUS } from "../utils/constants";

const ResultScreen = ({ route, navigation }) => {
  const { jobId, overlaysCount } = route.params;
  const [jobStatus, setJobStatus] = useState(JOB_STATUS.PENDING);
  const [progress, setProgress] = useState(0);
  const [message, setMessage] = useState("Processing started...");
  const [error, setError] = useState(null);
  const [downloadedVideoUri, setDownloadedVideoUri] = useState(null);
  const [isDownloading, setIsDownloading] = useState(false);

  useEffect(() => {
    const pollJobStatus = async () => {
      try {
        const response = await ApiService.getJobStatus(jobId);

        setJobStatus(response.status);
        setProgress(response.progress || 0);
        setMessage(response.message || "Processing...");
        setError(response.error);

        console.log("Job status:", response);

        // Continue polling if still processing
        if (
          response.status === JOB_STATUS.PROCESSING ||
          response.status === JOB_STATUS.PENDING
        ) {
          setTimeout(pollJobStatus, 2000); // Poll every 2 seconds
        } else if (response.status === JOB_STATUS.FAILED) {
          Alert.alert(
            "Processing Failed",
            response.error || "Unknown error occurred"
          );
        }
      } catch (err) {
        console.error("Status polling error:", err);
        setError(err.message);
        setTimeout(pollJobStatus, 5000); // Retry after 5 seconds on error
      }
    };

    pollJobStatus();
  }, [jobId]);

  const downloadVideo = async () => {
    if (jobStatus !== JOB_STATUS.COMPLETED) {
      Alert.alert("Error", "Video is not ready for download yet");
      return;
    }

    setIsDownloading(true);

    try {
      console.log("Starting download for job:", jobId);

      // Create download URL
      const downloadUrl = `${ApiService.api.defaults.baseURL}/result/${jobId}`;
      const fileUri = `${FileSystem.documentDirectory}edited_video_${jobId}.mp4`;

      console.log("Downloading from:", downloadUrl);
      console.log("Saving to:", fileUri);

      // Download the file
      const downloadResult = await FileSystem.downloadAsync(
        downloadUrl,
        fileUri
      );

      console.log("Download result:", downloadResult);

      if (downloadResult.status === 200) {
        setDownloadedVideoUri(downloadResult.uri);
        Alert.alert("Success!", "Video downloaded successfully!", [
          { text: "OK" },
          { text: "Share", onPress: () => shareVideo(downloadResult.uri) },
        ]);
      } else {
        throw new Error(
          `Download failed with status: ${downloadResult.status}`
        );
      }
    } catch (error) {
      console.error("Download error:", error);
      Alert.alert("Download Failed", error.message);
    } finally {
      setIsDownloading(false);
    }
  };

  const shareVideo = async (videoUri) => {
    try {
      await Share.share({
        url: videoUri,
        message: "Check out my edited video!",
      });
    } catch (error) {
      console.error("Share error:", error);
      Alert.alert("Share Failed", "Could not share the video");
    }
  };

  const openVideo = async () => {
    if (downloadedVideoUri) {
      try {
        await Linking.openURL(downloadedVideoUri);
      } catch (error) {
        Alert.alert("Error", "Could not open video");
      }
    }
  };

  const startOver = () => {
    navigation.navigate("Home");
  };

  const renderProgressBar = () => {
    if (Platform.OS === "android") {
      return (
        <ProgressBarAndroid
          styleAttr="Horizontal"
          indeterminate={false}
          progress={progress / 100}
          color="#2196F3"
          style={styles.progressBar}
        />
      );
    } else {
      return (
        <ProgressViewIOS
          progress={progress / 100}
          progressTintColor="#2196F3"
          style={styles.progressBar}
        />
      );
    }
  };

  const getStatusIcon = () => {
    switch (jobStatus) {
      case JOB_STATUS.PENDING:
        return "⏳";
      case JOB_STATUS.PROCESSING:
        return "⚙️";
      case JOB_STATUS.COMPLETED:
        return "✅";
      case JOB_STATUS.FAILED:
        return "❌";
      default:
        return "🔄";
    }
  };

  const getStatusColor = () => {
    switch (jobStatus) {
      case JOB_STATUS.PENDING:
        return "#FF9800";
      case JOB_STATUS.PROCESSING:
        return "#2196F3";
      case JOB_STATUS.COMPLETED:
        return "#4CAF50";
      case JOB_STATUS.FAILED:
        return "#f44336";
      default:
        return "#666";
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.statusContainer}>
        <Text style={styles.statusIcon}>{getStatusIcon()}</Text>

        <Text style={[styles.statusText, { color: getStatusColor() }]}>
          {jobStatus.toUpperCase()}
        </Text>

        <Text style={styles.jobId}>Job ID: {jobId}</Text>

        <Text style={styles.overlaysInfo}>
          Processing {overlaysCount} overlay{overlaysCount !== 1 ? "s" : ""}
        </Text>

        {(jobStatus === JOB_STATUS.PROCESSING ||
          jobStatus === JOB_STATUS.PENDING) && (
          <View style={styles.processingContainer}>
            <Text style={styles.progressText}>
              {progress.toFixed(1)}% Complete
            </Text>
            {renderProgressBar()}
            <ActivityIndicator
              size="large"
              color="#2196F3"
              style={styles.spinner}
            />
          </View>
        )}

        <Text style={styles.message}>{message}</Text>

        {error && (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>Error: {error}</Text>
          </View>
        )}
      </View>

      <View style={styles.buttonsContainer}>
        {jobStatus === JOB_STATUS.COMPLETED && (
          <>
            <TouchableOpacity
              style={[styles.button, styles.downloadButton]}
              onPress={downloadVideo}
              disabled={isDownloading}
            >
              {isDownloading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.buttonText}>Download Video</Text>
              )}
            </TouchableOpacity>

            {downloadedVideoUri && (
              <>
                <TouchableOpacity
                  style={[styles.button, styles.shareButton]}
                  onPress={() => shareVideo(downloadedVideoUri)}
                >
                  <Text style={styles.buttonText}>Share Video</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.button, styles.openButton]}
                  onPress={openVideo}
                >
                  <Text style={styles.buttonText}>Open Video</Text>
                </TouchableOpacity>
              </>
            )}
          </>
        )}

        <TouchableOpacity
          style={[styles.button, styles.startOverButton]}
          onPress={startOver}
        >
          <Text style={styles.buttonText}>Start Over</Text>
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
    justifyContent: "space-between",
  },
  statusContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  statusIcon: {
    fontSize: 64,
    marginBottom: 20,
  },
  statusText: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 10,
  },
  jobId: {
    fontSize: 14,
    color: "#666",
    marginBottom: 5,
    textAlign: "center",
  },
  overlaysInfo: {
    fontSize: 16,
    color: "#333",
    marginBottom: 20,
  },
  processingContainer: {
    width: "100%",
    alignItems: "center",
    marginBottom: 20,
  },
  progressText: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#2196F3",
  },
  progressBar: {
    width: "100%",
    height: 20,
    marginBottom: 20,
  },
  spinner: {
    marginBottom: 20,
  },
  message: {
    fontSize: 16,
    textAlign: "center",
    color: "#666",
    marginBottom: 20,
  },
  errorContainer: {
    backgroundColor: "#ffebee",
    padding: 15,
    borderRadius: 8,
    marginBottom: 20,
    width: "100%",
  },
  errorText: {
    color: "#f44336",
    textAlign: "center",
    fontSize: 14,
  },
  buttonsContainer: {
    gap: 10,
  },
  button: {
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: "center",
  },
  downloadButton: {
    backgroundColor: "#4CAF50",
  },
  shareButton: {
    backgroundColor: "#FF9800",
  },
  openButton: {
    backgroundColor: "#9C27B0",
  },
  startOverButton: {
    backgroundColor: "#2196F3",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});

export default ResultScreen;
