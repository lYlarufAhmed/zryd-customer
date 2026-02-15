# ZRYD - Customer Scooter Rental App

ZRYD is a mobile application built with React Native and Expo that enables customers to rent scooters and vehicles on-demand. This is the customer-facing application that provides a seamless rental experience from browsing available vehicles to completing returns.

## Table of Contents

- [Overview](#overview)
- [Customer User Flows](#customer-user-flows)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Setup Instructions](#setup-instructions)
- [Environment Variables](#environment-variables)
- [Project Structure](#project-structure)

---

## Overview

ZRYD is a customer-only mobile application designed for quick and easy scooter/vehicle rentals. The app handles the complete rental lifecycle including:

- User registration and identity verification
- Vehicle browsing and selection
- Rider management (adults and minors)
- Payment processing
- Active rental tracking
- Rental history

---

## Customer User Flows

### Flow 1: New Customer Registration & First Rental

**Complete onboarding and first rental experience**

1. **WelcomeScreen** - Launch the app, view intro video
   - Tap "Sign Up" or "Login"

2. **CustomerOnboardingProfileScreen** - Create your profile
   - Enter personal information (name, DOB, phone, address, gender)
   - Submit profile to create account

3. **CustomerOnboardingVeriffScreen** - Verify your identity
   - Complete ID verification through Veriff integration
   - Upload government-issued ID
   - Complete facial recognition

4. **CustomerOnboardingVeriffResultScreen** - Wait for approval
   - View verification status
   - Wait for admin approval (usually instant)

5. **CustomerOnboardingTandCScreen** - Accept terms & conditions
   - Review and accept rental agreement
   - Provide signature for waiver

6. **CustomerHomeScreen** - Main dashboard
   - View "RYD Now!" button to start rental
   - Access rental history
   - View current rentals

7. **CustomerChooseRYDScreen** - Browse available vehicles
   - View all available scooters/vehicles at your location
   - See vehicle details, pricing, and availability
   - Select vehicle type and rental duration
   - Choose rental package options

8. **CustomerAssignRYDerScreen** - Assign authorized riders
   - Select existing riders from your account
   - Or tap "Add New Rider" to register a new rider
   - Provide driver's license verification for adult riders
   - Get parent consent for minor riders

9. **AddPaymentMethodScreen** - Add payment method (if first time)
   - Enter credit/debit card information via Square
   - Save card securely for future rentals

10. **CustomerRYDScreen** - View active rental
    - See rental timer and current charges
    - View vehicle location and details
    - Access return instructions

11. **CustomerOnGoingOrderDetailsScreen** - Manage ongoing rental
    - Track real-time rental duration
    - View accumulated charges
    - Complete return process
    - Report issues if needed

---

### Flow 2: Returning Customer - Quick Rental

**Streamlined rental process for existing customers**

1. **WelcomeScreen** - Launch app
   - Tap "Login"

2. **LoginScreen** - Enter credentials
   - Input email and password
   - Tap "Login"

3. **CustomerLoadingScreen** - Authentication redirect
   - Automatic verification of credentials
   - Load user profile and preferences

4. **CustomerHomeScreen** - Land on dashboard
   - Tap "RYD Now!" to start new rental

5. **CustomerChooseRYDScreen** - Select vehicle
   - Browse available vehicles
   - Choose rental option
   - Proceed to checkout

6. **CustomerAssignRYDerScreen** - Assign rider
   - Select from existing authorized riders
   - Proceed to payment (saved card auto-selected)

7. **CustomerRYDScreen** - Active rental begins
   - View rental details
   - Track time and charges
   - Ride and enjoy!

**Total time: ~2 minutes for repeat customers**

---

### Flow 3: Manage Authorized Riders

**Add family members or friends as authorized riders**

1. **CustomerHomeScreen** - Navigate to Ryders
   - Tap "RYDers" tab in bottom navigation

2. **CustomerRydersScreen** - View all riders
   - See list of all authorized riders on your account
   - View rider status (verified, pending, etc.)
   - Options to View, Edit, or Add riders

3. **CustomerAddNewRYDerOptionsScreen** - Choose rider type
   - Select "Adult Rider" (requires driver's license)
   - Or select "Minor Rider" (requires parent consent)

4. **CustomerAddRYDerScreen** - Enter rider details
   - Fill in rider information:
     - Full name
     - Date of birth
     - Phone number (optional)
     - Driver's license info (for adults)
   - Upload driver's license photo (for adults)
   - Collect digital signature for waiver
   - Submit for verification

5. **CustomerRydersScreen** - Confirmation
   - New rider added to your account
   - Available for future rental assignments

**Alternative Actions:**
- **CustomerViewRYDerDetailsScreen** - View rider information and verification status
- **CustomerEditRYDerDetailsScreen** - Update rider details or re-verify license

---

### Flow 4: View Rental History

**Access past rentals and receipts**

1. **CustomerHomeScreen** - Main dashboard
   - Scroll down to "Rental History" section
   - Or navigate through menu

2. **CustomerRYDHistoryScreen** - Browse past rentals
   - View chronological list of all completed rentals
   - See rental date, vehicle type, duration, cost
   - Filter by date range or vehicle type
   - Tap any rental to view details

3. **CustomerOrderDetailsScreen** - View rental details
   - Complete rental summary:
     - Vehicle information
     - Rental start/end times
     - Total duration
     - Itemized charges
     - Payment method used
     - Assigned rider(s)
   - Download or email receipt
   - Report issues with past rental

---

### Flow 5: Active Rental Management

**Monitor and complete an ongoing rental**

1. **CustomerHomeScreen** or **CustomerRYDScreen** - View active rental
   - Access via "RYD" tab in bottom navigation
   - See rental timer (real-time duration)
   - View current accumulated charges
   - Check vehicle details

2. **CustomerOnGoingOrderDetailsScreen** - Rental details
   - Full rental information:
     - Start time and location
     - Assigned riders
     - Current duration
     - Rate per hour/day
     - Current total charges
     - Vehicle info and QR code
   
   **Actions available:**
   - **Extend Rental** - Add more time
   - **End Rental** - Complete return process
   - **Contact Support** - Report issues
   - **View Map** - See pickup/return locations

3. **Complete Return** - End rental process
   - Confirm vehicle returned to designated location
   - Take final photo of vehicle (if required)
   - Submit return
   - Receive final receipt via email

---

### Flow 6: Profile & Payment Management

**Update account settings and payment methods**

1. Navigate to **CustomerProfileScreen** (via bottom tab "Profile")

2. **View/Edit Profile Information:**
   - Name, email, phone
   - Address
   - Date of birth
   - Verification status

3. **Manage Payment Methods:**
   - View saved payment methods
   - Add new card via **AddPaymentMethodScreen**
   - Set default payment method
   - Remove old payment methods

4. **Account Settings:**
   - Change password (redirects to **ForgotPasswordScreen**)
   - Notification preferences
   - Logout

---

### Flow 7: Password Recovery

**Reset forgotten password**

1. **LoginScreen** - Tap "Forgot Password?"

2. **ForgotPasswordScreen** - Request reset
   - Enter registered email address
   - Tap "Send Reset Link"
   - Check email for reset code

3. **ResetPasswordScreen** - Create new password
   - Enter reset code from email
   - Enter new password
   - Confirm new password
   - Submit

4. **LoginScreen** - Login with new password
   - Return to login screen
   - Use new credentials to login

---

## Features

### User Authentication & Onboarding
- ✅ Email/password registration and login
- ✅ Identity verification via Veriff
- ✅ Signature capture for waivers
- ✅ Terms & conditions acceptance
- ✅ Secure password reset

### Vehicle Rental
- ✅ Browse available scooters/vehicles in real-time
- ✅ View vehicle details, pricing, and availability
- ✅ Multiple rental duration options
- ✅ Real-time availability updates
- ✅ QR code scanning for vehicle pickup

### Rider Management
- ✅ Add unlimited authorized riders
- ✅ Adult rider verification (driver's license required)
- ✅ Minor rider support (parent consent required)
- ✅ Digital signature collection
- ✅ Edit and manage rider profiles

### Payment Processing
- ✅ Secure payment via Square integration
- ✅ Save multiple payment methods
- ✅ Automatic charging based on rental duration
- ✅ Itemized receipts
- ✅ Payment history

### Active Rental Tracking
- ✅ Real-time rental timer
- ✅ Live cost calculation
- ✅ Rental duration tracking
- ✅ Easy return process
- ✅ Rental extensions

### Rental History
- ✅ Complete rental history
- ✅ Downloadable receipts
- ✅ Filter by date and vehicle type
- ✅ Issue reporting for past rentals

---

## Tech Stack

### Frontend
- **React Native** (0.73.6) - Mobile framework
- **Expo** (~50.0.17) - Development platform
- **React Navigation** (v6) - Navigation (Stack, Tab, Drawer)
- **Draftbit UI** (50.6.5) - UI component library

### State Management
- **React Query** (3.39.3) - Server state management and caching
- **React Context API** - Global state (auth, user data)
- **AsyncStorage** - Local persistent storage

### Third-Party Integrations
- **Veriff** - Identity verification
- **Square** - Payment processing
- **Google Maps** - Location services
- **Expo Camera** - QR code scanning
- **Expo Notifications** - Push notifications

### Key Libraries
- `react-native-signature-canvas` - Digital signatures
- `react-native-maps` - Map integration
- `react-native-flash-message` - Toast notifications
- `lottie-react-native` - Animations
- `google-libphonenumber` - Phone number validation
- `date-fns` - Date manipulation

---

## Setup Instructions

### Prerequisites
- Node.js 18+ and npm/yarn
- iOS: Xcode 14+ and CocoaPods
- Android: Android Studio and JDK 17
- Expo CLI (`npm install -g expo-cli`)
- EAS CLI (`npm install -g eas-cli`) - for builds

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/lYlarufAhmed/zryd-customer.git
   cd zryd-customer
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and fill in your API keys (see [Environment Variables](#environment-variables) section)

4. **Start the development server**
   ```bash
   npm start
   # or
   expo start
   ```

5. **Run on device/simulator**
   - **iOS**: Press `i` in the terminal or scan QR code with Camera app
   - **Android**: Press `a` in the terminal or scan QR code with Expo Go app
   - **Web**: Press `w` in the terminal

### Building for Production

**iOS (requires Mac and Apple Developer account):**
```bash
eas build --platform ios
```

**Android:**
```bash
eas build --platform android
```

---

## Environment Variables

The app requires the following environment variables. Copy `.env.example` to `.env` and fill in your values:

### Required Variables

```bash
# API Configuration
ZRYD_API_BASE_URL=https://your-backend-api.com/api
ZRYD_API_ENV=Production

# Veriff Identity Verification
VERIFF_API_KEY=your_veriff_api_key

# Google Maps
GOOGLE_MAPS_API_KEY_IOS=your_ios_google_maps_key
GOOGLE_MAPS_API_KEY_ANDROID=your_android_google_maps_key

# Square Payment Processing (optional)
SQUARE_APP_ID=your_square_application_id

# Other Services
LUMINO_TOKEN=your_lumino_token_if_needed
```

### How to Get API Keys

1. **Veriff API Key**
   - Sign up at [https://veriff.com](https://veriff.com)
   - Create a new integration
   - Copy API key from dashboard

2. **Google Maps API Keys**
   - Go to [Google Cloud Console](https://console.cloud.google.com)
   - Enable Maps SDK for iOS and Android
   - Create API keys (separate for iOS and Android)
   - Restrict keys to your bundle ID/package name

3. **Square App ID**
   - Create account at [Square Developer](https://developer.squareup.com)
   - Create new application
   - Copy Application ID from credentials

### Environment Configuration

The app uses `config/env.js` to load environment variables via Expo Constants. In production builds, values are read from `app.json` extra config.

**For local development:** Variables are loaded from `.env`

**For production builds:** Update `app.json`:
```json
{
  "expo": {
    "extra": {
      "ZRYD_API_BASE_URL": "your_production_api_url",
      "VERIFF_API_KEY": "your_production_key",
      // ... other variables
    }
  }
}
```

---

## Project Structure

```
zryd-customer/
├── screens/                    # App screens
│   ├── WelcomeScreen.js
│   ├── LoginScreen.js
│   ├── CustomerHomeScreen.js
│   ├── CustomerChooseRYDScreen.js
│   ├── CustomerRYDScreen.js
│   └── ... (22 customer screens total)
│
├── components/                 # Reusable UI components
│   ├── LogoBlock.js
│   ├── TopNavigationBlock.js
│   ├── QRCodeBlock.js
│   ├── SignaturePadModalBlock.js
│   └── ... (34 components)
│
├── apis/                       # API integration
│   ├── ERYDXanoApi.js         # Main backend API
│   ├── VeriffAPIApi.js        # Identity verification
│   ├── SquareAPIApi.js        # Payment processing
│   └── QRCodeGeneratorApi.js  # QR code generation
│
├── config/                     # App configuration
│   ├── env.js                 # Environment variables
│   ├── GlobalVariableContext.js  # Global state
│   ├── Fonts.js               # Font configuration
│   └── cacheAssetsAsync.js    # Asset preloading
│
├── global-functions/           # Utility functions
│   ├── showBasicFlashMessage.js
│   ├── generateDeepLinkingURI.js
│   └── startVeriffSessionAndReturnStatusAsync.js
│
├── custom-files/               # Custom integrations
│   ├── CustomTabNav.js        # Custom tab bar
│   ├── FlashMessage.js        # Toast notifications
│   └── ExternalPackages.js    # Third-party packages
│
├── themes/                     # Styling
│   ├── palettes.js
│   └── Draftbit.js
│
├── App.js                      # App entry point
├── AppNavigator.js            # Navigation configuration
├── app.json                   # Expo configuration
├── package.json               # Dependencies
├── .env.example               # Environment template
└── README.md                  # This file
```

---

## Support

For customer support, please contact:
- **Email:** support@zryd.com
- **Phone:** 1-800-ZRYD-NOW

For technical issues or bug reports:
- Create an issue on [GitHub](https://github.com/lYlarufAhmed/zryd-customer/issues)

---

## License

Copyright © 2024 ZRYD. All rights reserved.

---

## Notes

- This is a customer-only application. Employee and admin functionality is handled by separate applications.
- The app connects to the same backend API as the full ERYD platform but only exposes customer-facing features.
- Ensure all API keys are kept secure and never committed to version control.
- The `.env` file is gitignored by default.

---

**Happy Riding with ZRYD! 🛴**
