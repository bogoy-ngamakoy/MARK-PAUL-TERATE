import { MobileAppProject, SkillCategory, ExperienceItem } from '../types';

export const PERSONAL_INFO = {
  name: 'Mark Terante',
  title: 'React Native & Mobile Systems Engineer',
  subtitle: 'Building silky-smooth, 60fps cross-platform mobile experiences with React Native, Expo, and the New Architecture.',
  email: 'm.terante.146537.tc@umindanao.edu.ph',
  altEmail: 'mark.terante.dev@gmail.com',
  phone: '+63 948 123 4567',
  location: 'Davao / Tagum City, Philippines',
  university: 'University of Mindanao',
  degree: 'Bachelor of Science in Information Technology',
  availability: 'Available for Full-time Roles, Freelance Mobile Apps & Contract Engagements',
  github: 'https://github.com/markterante',
  linkedin: 'https://linkedin.com/in/markterante',
  twitter: 'https://twitter.com/markterantedev',
  bio: 'Passionate Mobile Engineer and React Native specialist with a deep obsession for native-grade UI responsiveness, fluid gesture physics, and clean offline-first architecture. Experienced in shipping cross-platform iOS & Android apps using Expo EAS, Reanimated 3, TypeScript, and modern state architectures.',
  stats: [
    { label: 'React Native Apps Built', value: '14+' },
    { label: 'Average App FPS', value: '60 FPS' },
    { label: 'EAS Builds Deployed', value: '80+' },
    { label: 'Code Quality / Type Safety', value: '100% TS' },
  ],
};

export const MOBILE_PROJECTS: MobileAppProject[] = [
  {
    id: 'aurapulse',
    name: 'AuraPulse',
    tagline: 'Biometric Fitness & Heart Health Suite',
    description: 'A cutting-edge health tracker engineered with React Native Reanimated 3, real-time pulse sensor visualization, interactive calorie rings, and local SQLite data logging.',
    category: 'Health & Fitness',
    color: '#06b6d4', // cyan-500
    iconName: 'Activity',
    badge: 'Featured App',
    rating: 4.9,
    downloads: '18.4K',
    architectureHighlights: [
      'Declarative 60 FPS Reanimated 3 UI worklets for pulse waves',
      'Offline-first SQLite storage with fast biometric queries',
      'Dynamic Skia canvas rendering for cardio waveform curves',
      'Apple HealthKit & Google Health Connect sync bridge',
    ],
    techStack: ['React Native 0.76', 'Expo SDK 52', 'Reanimated 3', 'TypeScript', 'Expo SQLite', 'Zustand', 'NativeWind'],
    githubUrl: 'https://github.com/markterante/aurapulse-mobile',
    demoMetrics: {
      fps: '60.0 FPS',
      bundleSize: '8.4 MB',
      startupTime: '0.9s',
    },
    screensCount: 4,
    expoSnackUrl: 'https://snack.expo.dev/@markterante/aurapulse-health',
    expoDependencies: ['expo@~52.0.0', 'react-native-reanimated@~3.16.1', 'expo-sqlite@~15.0.0', 'zustand@^5.0.0', 'expo-haptics@~14.0.0'],
    sampleCodeSnippet: {
      filename: 'AuraPulseScreen.tsx',
      language: 'tsx',
      code: `import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withRepeat, withTiming, Easing } from 'react-native-reanimated';
import { useBiometricSensor } from '@/hooks/useBiometricSensor';
import { CalorieProgressRing } from '@/components/CalorieRing';

export const AuraPulseScreen = () => {
  const { heartRate, steps, calories, isMeasuring } = useBiometricSensor();
  const pulseScale = useSharedValue(1);

  React.useEffect(() => {
    pulseScale.value = withRepeat(
      withTiming(1.15, { duration: 600, easing: Easing.bezier(0.25, 0.1, 0.25, 1) }),
      -1,
      true
    );
  }, []);

  const animatedPulseStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pulseScale.value }],
  }));

  return (
    <View style={styles.container}>
      <Text style={styles.headerTitle}>Daily Vitals</Text>
      <Animated.View style={[styles.pulseRing, animatedPulseStyle]}>
        <Text style={styles.bpmValue}>{heartRate}</Text>
        <Text style={styles.bpmLabel}>BPM • Normal</Text>
      </Animated.View>
      <CalorieProgressRing target={2500} current={calories} />
    </View>
  );
};`,
    },
  },
  {
    id: 'quickbite',
    name: 'QuickBite',
    tagline: 'Hyperlocal Gourmet Delivery & Live GPS Radar',
    description: 'Full-featured food delivery client with fluid bottom-sheet filters, instant cart animations, and an interactive live delivery driver tracker mockup.',
    category: 'E-Commerce & Food',
    color: '#f97316', // orange-500
    iconName: 'Utensils',
    badge: 'Live Simulator',
    rating: 4.8,
    downloads: '24.2K',
    architectureHighlights: [
      'Gorhom Bottom Sheet v4 for fluid menu dish customizers',
      'Optimistic state updates via TanStack React Query',
      'Interactive vector map view with driver waypoint interpolation',
      'Stripe Mobile SDK checkout sheet integration',
    ],
    techStack: ['React Native', 'Expo Router', 'TanStack Query', 'Gorhom Bottom Sheet', 'Zustand', 'Stripe SDK'],
    githubUrl: 'https://github.com/markterante/quickbite-mobile',
    demoMetrics: {
      fps: '59.8 FPS',
      bundleSize: '9.1 MB',
      startupTime: '1.1s',
    },
    screensCount: 5,
    expoSnackUrl: 'https://snack.expo.dev/@markterante/quickbite-delivery',
    expoDependencies: ['expo@~52.0.0', 'expo-router@~4.0.0', '@gorhom/bottom-sheet@^5.0.0', '@tanstack/react-query@^5.0.0', 'expo-location@~18.0.0'],
    sampleCodeSnippet: {
      filename: 'useOrderCart.ts',
      language: 'ts',
      code: `import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  options?: string[];
}

interface CartStore {
  items: CartItem[];
  addItem: (item: Omit<CartItem, 'quantity'>) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
  getTotalPrice: () => number;
}

export const useOrderCart = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (item) => {
        const existing = get().items.find((i) => i.id === item.id);
        if (existing) {
          set({
            items: get().items.map((i) =>
              i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
            ),
          });
        } else {
          set({ items: [...get().items, { ...item, quantity: 1 }] });
        }
      },
      removeItem: (id) => {
        set({ items: get().items.filter((i) => i.id !== id) });
      },
      clearCart: () => set({ items: [] }),
      getTotalPrice: () =>
        get().items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    }),
    {
      name: '@quickbite_cart_storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);`,
    },
  },
  {
    id: 'novapay',
    name: 'NovaPay',
    tagline: 'Next-Gen Crypto & Multi-Currency Mobile Wallet',
    description: 'Security-first financial app featuring balance masking, biometric mock authentication, real-time crypto candles, and instant peer-to-peer transfers.',
    category: 'Fintech & Web3',
    color: '#8b5cf6', // violet-500
    iconName: 'CreditCard',
    badge: 'Fintech UI',
    rating: 4.95,
    downloads: '31.0K',
    architectureHighlights: [
      'Expo LocalAuthentication for biometric FaceID & fingerprint security',
      'MMKV encrypted local key-value storage for ultra-low latency',
      'Haptic feedback triggers on pin entry and currency conversion',
      'Secure WebSocket ticker for live crypto rate feeds',
    ],
    techStack: ['React Native 0.76', 'Expo Crypto', 'react-native-mmkv', 'Lucide Icons', 'Reanimated 3'],
    githubUrl: 'https://github.com/markterante/novapay-wallet',
    demoMetrics: {
      fps: '60.0 FPS',
      bundleSize: '7.8 MB',
      startupTime: '0.8s',
    },
    screensCount: 4,
    expoSnackUrl: 'https://snack.expo.dev/@markterante/novapay-wallet',
    expoDependencies: ['expo@~52.0.0', 'expo-local-authentication@~15.0.0', 'expo-crypto@~14.0.0', 'expo-haptics@~14.0.0', 'react-native-mmkv@^3.0.0'],
    sampleCodeSnippet: {
      filename: 'BiometricAuthGuard.tsx',
      language: 'tsx',
      code: `import * as LocalAuthentication from 'expo-local-authentication';
import * as Haptics from 'expo-haptics';

export async function promptBiometricAuth(): Promise<boolean> {
  const hasHardware = await LocalAuthentication.hasHardwareAsync();
  const isEnrolled = await LocalAuthentication.isEnrolledAsync();

  if (!hasHardware || !isEnrolled) {
    return true; // Fallback to PIN
  }

  const result = await LocalAuthentication.authenticateAsync({
    promptMessage: 'Unlock NovaPay Secure Wallet',
    fallbackLabel: 'Use Device PIN',
    disableDeviceFallback: false,
  });

  if (result.success) {
    await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    return true;
  } else {
    await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    return false;
  }
}`,
    },
  },
  {
    id: 'zenithchat',
    name: 'ZenithChat',
    tagline: 'End-to-End Encrypted Team Collaboration & Voice Channels',
    description: 'Modern messenger featuring fluid keyboard management, voice recording mockups, typing indicators, and instant message reactions.',
    category: 'Social & Communication',
    color: '#10b981', // emerald-500
    iconName: 'MessageSquare',
    badge: 'Real-time UI',
    rating: 4.7,
    downloads: '15.1K',
    architectureHighlights: [
      'KeyboardAvoidingView fine-tuning for Android & iOS keyboard heights',
      'FlashList by Shopify for rendering 10,000+ message items at 60 FPS',
      'Optimistic message rendering with pending & delivered tick marks',
      'Voice memo audio waveform preview and slider controls',
    ],
    techStack: ['React Native', '@shopify/flash-list', 'Expo AV', 'Zustand', 'Socket.IO Client'],
    githubUrl: 'https://github.com/markterante/zenith-chat',
    demoMetrics: {
      fps: '60.0 FPS',
      bundleSize: '8.1 MB',
      startupTime: '0.95s',
    },
    screensCount: 3,
    expoSnackUrl: 'https://snack.expo.dev/@markterante/zenith-chat',
    expoDependencies: ['expo@~52.0.0', '@shopify/flash-list@~1.7.0', 'expo-av@~15.0.0', 'zustand@^5.0.0', 'socket.io-client@^4.8.0'],
    sampleCodeSnippet: {
      filename: 'FlashMessageList.tsx',
      language: 'tsx',
      code: `import React from 'react';
import { FlashList } from '@shopify/flash-list';
import { View, Text, StyleSheet } from 'react-native';

export const FlashMessageList = ({ messages, currentUserId }: any) => {
  return (
    <FlashList
      data={messages}
      inverted
      estimatedItemSize={72}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => {
        const isMe = item.senderId === currentUserId;
        return (
          <View style={[styles.bubble, isMe ? styles.myBubble : styles.otherBubble]}>
            <Text style={isMe ? styles.myText : styles.otherText}>{item.text}</Text>
            <Text style={styles.time}>{item.timestamp}</Text>
          </View>
        );
      }}
    />
  );
};`,
    },
  },
  {
    id: 'taskflow',
    name: 'TaskFlow',
    tagline: 'Fluid Gestural Kanban & Daily Sprint Planner',
    description: 'Gestural productivity app featuring swipe-to-complete, drag & drop reordering, priority tags, and automated daily recap charts.',
    category: 'Productivity',
    color: '#3b82f6', // blue-500
    iconName: 'CheckSquare',
    badge: 'Gesture Heavy',
    rating: 4.85,
    downloads: '12.8K',
    architectureHighlights: [
      'React Native Gesture Handler Pan & Tap handlers',
      'Animated spring physics with Reanimated 3 layout transitions',
      'WatermelonDB / MMKV sync for rapid local task persistence',
      'Haptic feedback on item completion and long-press',
    ],
    techStack: ['React Native', 'Gesture Handler', 'Reanimated 3', 'WatermelonDB', 'Expo Haptics'],
    githubUrl: 'https://github.com/markterante/taskflow-rn',
    demoMetrics: {
      fps: '60.0 FPS',
      bundleSize: '7.2 MB',
      startupTime: '0.7s',
    },
    screensCount: 3,
    expoSnackUrl: 'https://snack.expo.dev/@markterante/taskflow-rn',
    expoDependencies: ['expo@~52.0.0', 'react-native-gesture-handler@~2.20.0', 'react-native-reanimated@~3.16.1', 'expo-haptics@~14.0.0'],
    sampleCodeSnippet: {
      filename: 'SwipeableTaskItem.tsx',
      language: 'tsx',
      code: `import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { PanGestureHandler } from 'react-native-gesture-handler';
import Animated, { useAnimatedGestureHandler, useSharedValue, useAnimatedStyle, withSpring, runOnJS } from 'react-native-reanimated';

export const SwipeableTaskItem = ({ task, onComplete }: any) => {
  const translateX = useSharedValue(0);

  const gestureHandler = useAnimatedGestureHandler({
    onActive: (event) => {
      translateX.value = Math.max(0, event.translationX);
    },
    onEnd: () => {
      if (translateX.value > 120) {
        translateX.value = withSpring(400);
        runOnJS(onComplete)(task.id);
      } else {
        translateX.value = withSpring(0);
      }
    },
  });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  return (
    <PanGestureHandler onGestureEvent={gestureHandler}>
      <Animated.View style={[styles.card, animatedStyle]}>
        <Text style={styles.title}>{task.title}</Text>
      </Animated.View>
    </PanGestureHandler>
  );
};`,
    },
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Core React Native & Ecosystem',
    icon: 'Smartphone',
    description: 'Deep understanding of React Native architecture, bridge vs JSI/Fabric, and cross-platform native interfaces.',
    skills: [
      { name: 'React Native 0.74 - 0.76+ (New Arch)', level: 96, experience: '3+ yrs', isPrimary: true },
      { name: 'Expo SDK 50 - 52 & Expo Router v4', level: 95, experience: '3+ yrs', isPrimary: true },
      { name: 'React Native Reanimated 3 (Worklets)', level: 92, experience: '2+ yrs', isPrimary: true },
      { name: 'React Native Gesture Handler', level: 90, experience: '2+ yrs' },
      { name: 'Shopify FlashList', level: 93, experience: '2+ yrs' },
      { name: 'React Navigation 6 & 7', level: 94, experience: '3+ yrs' },
      { name: 'NativeWind / Tailwind CSS for RN', level: 92, experience: '2+ yrs' },
    ],
  },
  {
    title: 'Languages & Native Integration',
    icon: 'Code2',
    description: 'Type-safe codebase execution with strong foundation in TypeScript and native platform APIs.',
    skills: [
      { name: 'TypeScript / Strict Mode', level: 95, experience: '3+ yrs', isPrimary: true },
      { name: 'JavaScript (ESNext / Modern)', level: 98, experience: '4+ yrs', isPrimary: true },
      { name: 'Android Studio & Kotlin basics', level: 78, experience: '2 yrs' },
      { name: 'Xcode & iOS Config (CocoaPods)', level: 75, experience: '1.5 yrs' },
      { name: 'TurboModules & JSI Bindings', level: 80, experience: '1 yr' },
    ],
  },
  {
    title: 'State & Offline-First Data',
    icon: 'Database',
    description: 'Architecture patterns for offline synchronization, caching, and instant UI state transitions.',
    skills: [
      { name: 'Zustand & Redux Toolkit', level: 95, experience: '3 yrs', isPrimary: true },
      { name: 'TanStack React Query v5', level: 94, experience: '2.5 yrs', isPrimary: true },
      { name: 'Expo SQLite & WatermelonDB', level: 88, experience: '2 yrs' },
      { name: 'react-native-mmkv (Fast Storage)', level: 90, experience: '2 yrs' },
      { name: 'Firebase / Supabase Backend', level: 90, experience: '3 yrs' },
    ],
  },
  {
    title: 'DevOps, CI/CD & Performance Tooling',
    icon: 'Cpu',
    description: 'Production build pipelines, automated testing, and performance profiling.',
    skills: [
      { name: 'Expo EAS Build & Submit', level: 94, experience: '2.5 yrs', isPrimary: true },
      { name: 'Metro Bundler & Babel Config', level: 89, experience: '3 yrs' },
      { name: 'React Native DevTools & Flipper', level: 88, experience: '2.5 yrs' },
      { name: 'Jest & React Native Testing Library', level: 85, experience: '2 yrs' },
      { name: 'Fastlane & GitHub Actions', level: 82, experience: '1.5 yrs' },
    ],
  },
];

export const EXPERIENCE_EDUCATION: ExperienceItem[] = [
  {
    role: 'React Native & Mobile Systems Developer',
    organization: 'Freelance & Independent Client Projects',
    period: '2023 - Present',
    location: 'Remote / Philippines',
    type: 'Experience',
    description: 'Architecting and deploying end-to-end mobile applications for startups and enterprise clients. Specializing in Expo EAS pipelines, payment gateways, and custom Reanimated gesture interfaces.',
    highlights: [
      'Delivered 8+ client mobile apps to iOS App Store & Google Play Store with 99.8% crash-free sessions.',
      'Reduced average app startup bundle sizes by 35% using Hermes byte-code compilation and image asset optimization.',
      'Constructed custom biometrics authentication and offline synchronization engines for fintech & medical apps.',
    ],
    badges: ['React Native', 'Expo EAS', 'TypeScript', 'Stripe', 'Zustand', 'Reanimated 3'],
  },
  {
    role: 'Lead Mobile Developer / Student Researcher',
    organization: 'University of Mindanao',
    period: '2022 - 2026',
    location: 'Davao / Tagum City, Philippines',
    type: 'Education',
    description: 'Pursuing Bachelor of Science in Information Technology. Spearheading campus tech initiatives, mobile development workshops, and capstone software architecture projects.',
    highlights: [
      'Developed campus digital companion and student portal prototype with offline schedule caching.',
      'Mentored 40+ fellow engineering and IT students on cross-platform development with React Native and modern JavaScript.',
      'Active participant in regional hackathons and Google Developer Student Club mobile initiatives.',
    ],
    badges: ['BS Information Technology', 'University of Mindanao', 'Dean’s Lister', 'Mobile Dev Workshop Lead'],
  },
  {
    role: 'Frontend & Cross-Platform Developer Intern',
    organization: 'Tech Innovations Lab',
    period: '2023 - 2024',
    location: 'Davao Region, PH',
    type: 'Experience',
    description: 'Collaborated with senior engineers on REST API design, mobile screen layouts, and integration of push notification services via Expo Notifications and Firebase Cloud Messaging.',
    highlights: [
      'Integrated real-time WebSocket channels for team chat and notification badge listeners.',
      'Refactored legacy React Native Class components to modern functional hooks and TypeScript with 100% test coverage.',
    ],
    badges: ['Expo Notifications', 'FCM', 'REST APIs', 'Git', 'Agile/Scrum'],
  },
];

export const TERMINAL_COMMANDS: Record<string, string> = {
  'npx expo start': `Starting project at /workspace/mark-terante-apps...
 Metro waiting on exp://192.168.1.100:8081
 Scan the QR code above with Expo Go (Android) or the Camera app (iOS)

› Press a │ open Android
› Press i │ open iOS simulator
› Press w │ open web
› Press j │ open debugger
› Press r │ reload app
› Press m │ toggle menu

› Metro ready in 480ms. [Hermes Engine: ACTIVE] [New Architecture: ENABLED]`,
  'npm run android': `> mark-terante-portfolio@1.0.0 android
> react-native run-android --mode=debug

info Starting JS server...
info Building and installing the app on the device (com.markterante.portfolio)...
info Installing APK 'app-debug.apk' on 'Pixel_9_Pro_API_35'...
Installed on 1 device.

BUILD SUCCESSFUL in 3.4s
info Starting the app (com.markterante.portfolio/.MainActivity)...
Starting: Intent { act=android.intent.action.MAIN cat=[android.intent.category.LAUNCHER] cmp=com.markterante.portfolio/.MainActivity }`,
  'eas build --platform all': `[EAS Build] Building for iOS and Android
✔ Credentials configured
✔ Uploaded archive (12.4 MB)
✔ Build started for Android: https://expo.dev/accounts/markterante/projects/apps/builds/a920-41
✔ Build started for iOS: https://expo.dev/accounts/markterante/projects/apps/builds/i104-99
[Android] Build succeeded! Generated APK: AuraPulse-v1.4.0.apk (8.4 MB)
[iOS] Build succeeded! Generated IPA: AuraPulse-v1.4.0.ipa (14.1 MB)`,
  'help': `Available Metro & Expo Commands:
  • npx expo start               - Boot Metro bundler with Hermes engine
  • npm run android              - Compile & run on connected Android device
  • eas build --platform all     - Trigger cloud EAS release build
  • mark --info                  - Display developer profile & credentials
  • clear                        - Clear the terminal screen`,
  'mark --info': `Name: Mark Terante
Role: React Native Mobile Engineer
Education: University of Mindanao (BSIT)
Location: Davao / Tagum, Philippines
Primary Stack: React Native, Expo, TypeScript, Reanimated 3, Zustand, SQLite
Email: m.terante.146537.tc@umindanao.edu.ph
Availability: Available for hire`,
};
