import { Alert, Linking } from 'react-native';

export async function openLink(url, failMessage = 'Could not open this link.') {
  try {
    const supported = await Linking.canOpenURL(url);
    if (!supported) {
      Alert.alert('Unable to open', failMessage);
      return false;
    }
    await Linking.openURL(url);
    return true;
  } catch {
    Alert.alert('Unable to open', failMessage);
    return false;
  }
}
