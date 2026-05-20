# CitiFix SL

CitiFix SL is a professional Expo React Native civic productivity app for Sri Lanka. Citizens can report public issues such as potholes, garbage problems, broken street lights, water leaks, flooding and unsafe areas.

## Features

- Premium dark UI with glassmorphism cards
- Sinhala + English mixed labels
- Bottom tab navigation
- Onboarding screen
- Home dashboard with civic score
- Report issue form with validation
- Image upload using Expo Image Picker
- GPS tagging using Expo Location
- Local saved reports using AsyncStorage
- My Reports list with pull-to-refresh and empty states
- Community Alerts with visible acknowledge actions
- Profile screen with citizen score and total reports

## Project Structure

```text
App.js
components/
  EmptyState.js
  GlassCard.js
  PrimaryButton.js
  ReportCard.js
  ScreenShell.js
  theme.js
screens/
  CommunityAlertsScreen.js
  HomeScreen.js
  MyReportsScreen.js
  OnboardingScreen.js
  ProfileScreen.js
  ReportIssueScreen.js
utils/
  storage.js
```

## Run

```bash
npm install
npx expo start
```

Then open the app in Expo Go, an Android emulator, or an iOS simulator.

## Notes

Reports are saved locally on the device for this project build. Clearing app storage or using the clear action in My Reports will remove saved reports.
