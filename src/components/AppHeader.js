import React from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { colors, INSTAGRAM_URL } from '../theme';
import { openLink } from '../utils/links';
import { CircleButton } from './ui';

export const APP_HEADER_HEIGHT = 84;

export default function AppHeader() {
  return (
    <View style={styles.header}>
      <View style={styles.brandBlock}>
        <Image
          source={require('../assets/images/Taravee-logo.png')}
          style={styles.brandLogo}
          resizeMode="contain"
          accessibilityLabel="Taravée"
        />
      </View>
      <CircleButton
        icon="logo-instagram"
        label="Open Instagram"
        onPress={() => openLink(INSTAGRAM_URL, 'Could not open Instagram.')}
        size={40}
        iconSize={20}
        style={styles.igBtn}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    height: APP_HEADER_HEIGHT,
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
    backgroundColor: colors.bg,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
    zIndex: 10,
  },
  brandBlock: { alignItems: 'center' },
  brandLogo: {
    width: 168,
    height: 86,
  },
  igBtn: { position: 'absolute', right: 20, top: 18 },
});
