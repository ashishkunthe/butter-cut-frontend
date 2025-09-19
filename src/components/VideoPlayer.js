import React, { useState, useImperativeHandle, forwardRef } from "react";
import { View, StyleSheet, Dimensions, Text } from "react-native";
import { Video } from "expo-video";

const { width: screenWidth } = Dimensions.get("window");

const VideoPlayer = forwardRef(({ videoUri, overlays, onTimeUpdate }, ref) => {
  const [video, setVideo] = useState(null);
  const [status, setStatus] = useState({});
  const [videoHeight, setVideoHeight] = useState(200);

  useImperativeHandle(ref, () => ({
    getCurrentTime: () => status.positionMillis / 1000 || 0,
    seekTo: (seconds) => video?.setPositionAsync(seconds * 1000),
    play: () => video?.playAsync(),
    pause: () => video?.pauseAsync(),
  }));

  const handlePlaybackStatusUpdate = (playbackStatus) => {
    setStatus(playbackStatus);
    if (playbackStatus.positionMillis && onTimeUpdate) {
      onTimeUpdate(playbackStatus.positionMillis / 1000);
    }
  };

  const renderOverlayPreview = () => {
    const currentTime = (status.positionMillis || 0) / 1000;

    return overlays
      .filter(
        (overlay) =>
          currentTime >= overlay.start_time && currentTime <= overlay.end_time
      )
      .map((overlay, index) => (
        <View
          key={overlay.id}
          style={[
            styles.overlayPreview,
            {
              left: overlay.x * screenWidth,
              top: overlay.y * 200, // Assuming video height is 200
            },
          ]}
        >
          {overlay.type === "text" && (
            <Text style={styles.overlayText}>{overlay.content}</Text>
          )}
          {overlay.type === "image" && <View style={styles.imagePlaceholder} />}
          {overlay.type === "video" && <View style={styles.videoPlaceholder} />}
        </View>
      ));
  };

  return (
    <View style={styles.container}>
      <Video
        ref={(r) => setVideo(r)}
        source={{ uri: videoUri }}
        style={styles.video}
        useNativeControls
        resizeMode="contain"
        shouldPlay={false}
        onLayout={(event) => {
          const { height } = event.nativeEvent.layout;
          setVideoHeight(height);
        }}
        onPlaybackStatusUpdate={handlePlaybackStatusUpdate}
      />
      <View style={styles.overlayContainer}>{renderOverlayPreview()}</View>
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: "relative",
  },
  video: {
    flex: 1,
    width: "100%",
  },
  overlayContainer: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    pointerEvents: "none",
  },
  overlayPreview: {
    position: "absolute",
    padding: 5,
    backgroundColor: "rgba(0,0,0,0.3)",
    borderRadius: 4,
  },
  overlayText: {
    color: "#fff",
    fontSize: 16,
    textAlign: "center",
  },
  imagePlaceholder: {
    width: 50,
    height: 50,
    backgroundColor: "rgba(255,0,0,0.5)",
    borderRadius: 4,
  },
  videoPlaceholder: {
    width: 80,
    height: 60,
    backgroundColor: "rgba(0,0,255,0.5)",
    borderRadius: 4,
  },
});

export default VideoPlayer;
