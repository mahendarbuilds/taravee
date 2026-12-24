import React from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, fonts } from '../theme';

// One button style for the whole app: gold gradient pill, or a thin gold outline.
export function GoldButton({ title, onPress, outline = false, icon, style, disabled }) {
  const textColor = outline ? colors.goldDeep : colors.text;
  // Arrows follow the label; every other icon leads it.
  const trailing = icon === 'arrow-forward';
  const iconEl = icon ? <Ionicons name={icon} size={16} color={textColor} /> : null;

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={title}
      accessibilityState={{ disabled: !!disabled }}
      style={({ pressed }) => [
        styles.btn,
        outline && styles.btnOutline,
        disabled && { opacity: 0.5 },
        pressed && { opacity: 0.85 },
        style,
      ]}
    >
      {!outline ? (
        <LinearGradient
          colors={[colors.goldGradientStart, colors.goldGradientEnd]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[StyleSheet.absoluteFill, { borderRadius: radius.button }]}
        />
      ) : null}
      <View style={styles.btnContent}>
        {trailing ? null : iconEl}
        <Text
          style={[styles.btnText, { color: textColor }]}
          numberOfLines={1}
          adjustsFontSizeToFit
          minimumFontScale={0.8}
        >
          {title}
        </Text>
        {trailing ? iconEl : null}
      </View>
    </Pressable>
  );
}

// Round ivory button with a gold ring, for icon-only actions.
export function CircleButton({ icon, onPress, label, size = 44, iconSize = 20, active, style }) {
  return (
    <Pressable
      onPress={onPress}
      hitSlop={8}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={({ pressed }) => [
        styles.circle,
        { width: size, height: size, borderRadius: size / 2 },
        active && styles.circleActive,
        pressed && { opacity: 0.85 },
        style,
      ]}
    >
      <Ionicons name={icon} size={iconSize} color={colors.text} />
    </Pressable>
  );
}

export function Loader({ label }) {
  return (
    <View style={styles.center}>
      <ActivityIndicator color={colors.gold} size="large" />
      {label ? <Text style={styles.muted}>{label}</Text> : null}
    </View>
  );
}

export function ErrorRetry({ message, onRetry }) {
  return (
    <View style={styles.center}>
      <Ionicons name="cloud-offline-outline" size={40} color={colors.muted} />
      <Text style={[styles.muted, { marginVertical: 10, textAlign: 'center' }]}>
        {message || 'Something went wrong.'}
      </Text>
      {onRetry ? <GoldButton title="Try Again" outline icon="refresh" onPress={onRetry} /> : null}
    </View>
  );
}

export function OfflineBanner() {
  return (
    <View style={styles.offline}>
      <Ionicons name="wifi-outline" size={14} color="#000" />
      <Text style={styles.offlineText}>You're offline — showing what we have</Text>
    </View>
  );
}

export function SectionHeading({ eyebrow, title, light = true, action }) {
  return (
    <View style={styles.sectionHeader}>
      <View style={styles.sectionHeaderMain}>
        {eyebrow ? <Text style={styles.eyebrow}>{eyebrow.toUpperCase()}</Text> : null}
        <Text style={[styles.heading, { color: light ? colors.gold : colors.text }]} numberOfLines={1}>
          {title}
        </Text>
        <View style={styles.divider} />
      </View>
      {action}
    </View>
  );
}

export function Badge({ label, filled }) {
  return (
    <View style={[styles.badge, filled ? styles.badgeFilled : styles.badgeOutline]}>
      <Text style={[styles.badgeText, { color: filled ? '#000' : colors.gold }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  btn: {
    borderRadius: radius.button,
    paddingVertical: 14,
    paddingHorizontal: 20,
    minHeight: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnOutline: { borderWidth: 1, borderColor: colors.gold, backgroundColor: colors.ivory },
  btnContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    maxWidth: '100%',
  },
  btnText: {
    fontFamily: fonts.displayMedium,
    letterSpacing: 1.5,
    fontSize: 13,
    textTransform: 'uppercase',
    flexShrink: 1,
    textAlign: 'center',
    includeFontPadding: false,
  },
  circle: {
    borderWidth: 1,
    borderColor: colors.gold,
    backgroundColor: colors.ivory,
    alignItems: 'center',
    justifyContent: 'center',
  },
  circleActive: { backgroundColor: colors.gold },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  muted: { color: colors.muted, marginTop: 8, fontFamily: fonts.light },
  offline: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: colors.gold,
    paddingVertical: 6,
  },
  offlineText: { color: '#000', fontSize: 12, fontFamily: fonts.semiBold },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: 12,
    marginBottom: 16,
  },
  sectionHeaderMain: { flex: 1, minWidth: 0 },
  eyebrow: {
    color: colors.goldDeep,
    fontSize: 10,
    letterSpacing: 4,
    fontFamily: fonts.display,
    marginBottom: 4,
    textTransform: 'uppercase',
  },
  heading: { fontFamily: fonts.headingBold, fontSize: 34, lineHeight: 38 },
  divider: { width: 64, height: 1, backgroundColor: colors.gold, marginTop: 8, borderRadius: 1, opacity: 0.7 },
  badge: { borderRadius: radius.button, paddingHorizontal: 10, paddingVertical: 4 },
  badgeFilled: { backgroundColor: colors.gold },
  badgeOutline: { borderWidth: 1, borderColor: colors.border },
  badgeText: { fontSize: 11, fontFamily: fonts.semiBold },
});
