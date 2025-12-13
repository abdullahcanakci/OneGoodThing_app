import { styled } from 'nativewind';
import {
    SafeAreaView as RNSafeAreaView,
    SafeAreaViewProps,
} from 'react-native-safe-area-context';

export function SafeAreaView(props: SafeAreaViewProps) {
  return styled(RNSafeAreaView)(props);
}