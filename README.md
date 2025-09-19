# 🎥 Video Editor Frontend (React Native + Expo)

A powerful React Native frontend for video editing with overlay support.

## 🚀 Features

- **Video Upload**: Select videos from device storage
- **Real-time Preview**: Preview overlays on video timeline
- **Multiple Overlay Types**: Text, Image, and Video overlays
- **Intuitive Editor**: Drag-and-drop positioning and timing controls
- **Progress Tracking**: Real-time processing status updates
- **Result Management**: Download and share processed videos

## 📋 Prerequisites

- Node.js 16+ and npm/yarn
- Expo CLI (`npm install -g @expo/cli`)
- iOS Simulator or Android Emulator (or physical device)
- Backend API running on localhost:8000

## 🛠️ Installation

### 1. Project Setup

```bash
# Create new Expo project
npx create-expo-app video-editor-frontend
cd video-editor-frontend

# Install dependencies
npm install expo-av expo-document-picker expo-file-system expo-image-picker
npm install @react-navigation/native @react-navigation/stack
npm install react-native-screens react-native-safe-area-context
npm install react-native-gesture-handler react-native-reanimated
npm install axios
```

### 2. Configure Project Structure

```bash
# Create directory structure
mkdir -p src/{components,screens,services,utils,styles}
```

### 3. Copy Source Files

Copy all the provided source files into their respective directories:

- `App.js` - Main application component
- `src/screens/` - All screen components
- `src/components/` - Reusable components
- `src/services/` - API and file services
- `src/utils/` - Constants and helpers
- `src/styles/` - Global styles

### 4. Update Configuration

Update `app.json` with the provided configuration and ensure all required plugins are included.

## 🔧 Configuration

### API Configuration

Update `src/utils/constants.js` with your backend URL:

```javascript
// For local development
export const API_BASE_URL = "http://localhost:8000";

// For Android emulator
export const API_BASE_URL = "http://10.0.2.2:8000";

// For physical device (replace with your computer's IP)
export const API_BASE_URL = "http://192.168.1.100:8000";
```

### Permissions

The app requires the following permissions:

- Camera and photo library access (for image overlays)
- File system access (for video upload and download)

## 🚀 Running the App

### Development Server

```bash
# Start Expo development server
npm start
# or
expo start
```

### Platform-specific Commands

```bash
# Run on iOS Simulator
npm run ios

# Run on Android Emulator
npm run android

# Run on web browser
npm run web
```

## 📱 App Flow

### 1. Home Screen

- Select video from device storage
- Test backend connection
- Navigate to editor

### 2. Editor Screen

- Video player with overlay preview
- Add text, image, or video overlays
- Configure overlay properties:
  - Position (X, Y coordinates)
  - Timing (start and end times)
  - Type-specific settings (text content, font size, colors, etc.)
- Submit for processing

### 3. Result Screen

- Real-time processing status
- Progress tracking with visual indicators
- Download processed video
- Share functionality

## 🎨 Overlay Types

### Text Overlays

- **Content**: Customizable text
- **Position**: X, Y coordinates (0-1 relative)
- **Timing**: Start and end times in seconds
- **Styling**: Font size, color selection
- **Preview**: Real-time text overlay preview

### Image Overlays

- **Source**: Select from photo library
- **Position**: X, Y coordinates (0-1 relative)
- **Size**: Width and height (0-1 relative)
- **Timing**: Start and end times in seconds
- **Preview**: Placeholder preview in editor

### Video Overlays

- **Source**: Select video clips from storage
- **Position**: X, Y coordinates (0-1 relative)
- **Size**: Width and height (0-1 relative)
- **Timing**: Start and end times in seconds
- **Preview**: Placeholder preview in editor

## 🔧 API Integration

### Upload Video

```javascript
const response = await ApiService.uploadVideo(videoUri, overlays);
// Returns: { job_id, status, message }
```

### Check Status

```javascript
const status = await ApiService.getJobStatus(jobId);
// Returns: { job_id, status, progress, message, error }
```

### Download Result

```javascript
const videoFile = await ApiService.downloadResult(jobId);
// Downloads processed video file
```

## 🎯 Key Components

### VideoPlayer

- Plays selected video with native controls
- Shows overlay previews at current time
- Provides time update callbacks

### OverlayEditor

- Modal-based overlay configuration
- Sliders for position and timing
- Type-specific controls (text input, image picker, etc.)
- Real-time preview updates

### ResultScreen

- Polling-based status updates
- Progress visualization
- Download and share functionality

## 🔍 Troubleshooting

### Common Issues

1. **Backend Connection Failed**

   - Ensure backend is running on correct port
   - Update API_BASE_URL in constants.js
   - Check network connectivity

2. **Video Upload Fails**

   - Check file size limits
   - Verify video format support
   - Ensure proper permissions

3. **Overlay Preview Not Showing**

   - Check timing settings
   - Verify overlay position values
   - Ensure video is playing

4. **App Crashes on File Selection**
   - Check permissions in app.json
   - Ensure expo-document-picker is properly installed
   - Verify iOS/Android simulator setup

### Debug Tips

```javascript
// Enable console logging
console.log("Debug info:", data);

// Check API responses
console.log("API Response:", response);

// Monitor overlay updates
console.log("Overlay updated:", overlay);
```

## 📦 Building for Production

### Expo Build Service

```bash
# Build for iOS
eas build --platform ios

# Build for Android
eas build --platform android
```

### Local Builds

```bash
# iOS (requires Xcode)
npx expo run:ios --configuration Release

# Android
npx expo run:android --variant release
```

## 🎨 Customization

### Themes and Styling

- Modify `src/styles/globalStyles.js` for app-wide styling
- Update colors in the colors object
- Customize component styles in respective files

### Features Extension

- Add new overlay types in `OverlayEditor.js`
- Extend API service for additional endpoints
- Add more video processing options

## 🔐 Security Considerations

- Validate file types before upload
- Implement proper error handling
- Sanitize user inputs
- Use secure API endpoints in production

## 📈 Performance Optimization

- Implement video thumbnail previews
- Add caching for processed videos
- Optimize overlay preview rendering
- Use lazy loading for heavy components

---
