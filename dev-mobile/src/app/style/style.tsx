import { StyleSheet } from "react-native";

export default StyleSheet.create({
  Title: {
    justifyContent: "center",
    alignItems: "center",
    fontSize: 20,
    fontWeight: "bold",
    gap: 10,
  },
  main: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    width: 200,
    height: 30,
    backgroundColor: "#c12828",
    borderRadius: 25,
    shadowColor: "#000",
    textAlign: "center",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
  },
  Image: {
    width: 280,
    height: 220,
    borderRadius: 10,

  },
  MovieCard: {
    flex: 1,
  },
   container: {
    flexGrow: 1,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#F5C518',
    marginBottom: 20,
    textAlign: 'center',
  },
  bannerImage: {
    width: '100%',
    height: 160,
    borderRadius: 12,
    marginBottom: 28,
  },
  primaryButton: {
    width: '85%',
    backgroundColor: '#F5C518',
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 14,
  },
  primaryButtonText: {
    color: '#121212',
    fontSize: 18,
    fontWeight: 'bold',
  },
  secondaryButton: {
    width: '85%',
    backgroundColor: '#1E1E1E',
    borderWidth: 1,
    borderColor: '#F5C518',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 18,
  },
  secondaryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  tutoBox: {
    width: '95%',
    backgroundColor: '#6f6f6f',
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: '#333',
  },
  tutoTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#F5C518',
    marginBottom: 8,
  },
  tutoText: {
    color: '#E0E0E0',
    fontSize: 14,
    lineHeight: 21,
  },
});
