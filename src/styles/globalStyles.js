import { StyleSheet } from "react-native";

export const colors = {
  primary: "#2196F3",
  secondary: "#4CAF50",
  danger: "#f44336",
  warning: "#FF9800",
  success: "#4CAF50",
  info: "#00BCD4",
  light: "#f5f5f5",
  dark: "#333",
  text: "#333",
  textSecondary: "#666",
  border: "#ddd",
  white: "#fff",
};

export const globalStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.light,
  },
  centerContent: {
    justifyContent: "center",
    alignItems: "center",
  },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonPrimary: {
    backgroundColor: colors.primary,
  },
  buttonSecondary: {
    backgroundColor: colors.secondary,
  },
  buttonDanger: {
    backgroundColor: colors.danger,
  },
  buttonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: "bold",
  },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: colors.white,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: colors.text,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    color: colors.textSecondary,
    textAlign: "center",
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: 8,
    padding: 15,
    marginVertical: 5,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  section: {
    marginVertical: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: colors.text,
    marginBottom: 10,
  },
  error: {
    backgroundColor: "#ffebee",
    padding: 10,
    borderRadius: 8,
    marginVertical: 5,
  },
  errorText: {
    color: colors.danger,
    textAlign: "center",
  },
  success: {
    backgroundColor: "#e8f5e8",
    padding: 10,
    borderRadius: 8,
    marginVertical: 5,
  },
  successText: {
    color: colors.success,
    textAlign: "center",
  },
});
